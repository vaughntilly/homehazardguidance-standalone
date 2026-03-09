import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    // Support both single image (legacy) and multiple images array
    const images: string[] = body.images || (body.imageBase64 ? [body.imageBase64] : []);
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = `You are a home safety and fall-risk assessment expert. Analyze the provided image of a home interior or exterior and identify potential fall hazards, mobility risks, and safety concerns for older adults.

For each hazard found, provide:
- title: A short descriptive name
- room: The room or area shown (best guess)
- severity: "high", "medium", or "low"
- description: What the hazard is and why it's dangerous
- recommendation: A specific, actionable fix

Check for hazards across ALL of the following categories relevant to the image:

**Whole-Home Essentials**
- Pathways less than 36 inches wide
- Tripping hazards (loose rugs, cords, clutter)
- Poor or insufficient lighting in hallways and entryways
- Non-rocker-style light switches (harder for arthritic hands)
- Round door knobs instead of lever-style handles
- Unsecured or loose throw rugs without non-slip backing
- Missing night-lights in hallways and bathrooms
- Missing or non-functional smoke/carbon monoxide detectors

**Entryways**
- No step-free entrance option
- Missing handrails on steps (should be on both sides)
- Slippery surfaces on steps or porch
- No motion-sensor or adequate outdoor lighting
- No bench or shelf near the door for packages
- Hard-to-use locks (round knobs instead of lever or keyless)

**Living Room**
- Furniture blocking easy movement paths
- Seating that is too soft, low, or hard to get in/out of
- Remote controls, phones, or lighting out of reach from seating
- Hard-to-operate window coverings
- Unsecured area rugs

**Kitchen**
- Frequently used items stored too high or too low (not between waist and shoulder height)
- Round cabinet knobs instead of D-shaped pulls
- Missing under-cabinet task lighting
- Stove controls that are hard to read or reach
- No anti-scald devices on faucets
- Fire extinguisher missing or inaccessible
- No pull-out shelves or lazy Susans for deep cabinets

**Bathroom**
- Missing grab bars near toilet and shower/tub
- No shower chair or bench
- Missing non-slip mats inside and outside tub/shower
- No handheld showerhead
- Toilet too low (may need a riser)
- Round faucet knobs instead of lever-style handles
- Poor lighting around mirror and sink

**Bedroom**
- Blocked path from bed to bathroom
- No lamp or touch-activated light within reach of bed
- Missing night-lights for nighttime visibility
- Bed height too high or too low for easy entry/exit
- No phone or emergency device within reach of bed

**Stairs & Hallways**
- Missing handrails (should be on both sides)
- No non-slip treads on steps
- Poor or uneven lighting; missing switches at top and bottom
- Step edges not marked with contrasting tape
- Cluttered hallways

**Laundry / Utility Room**
- Washer/dryer too low (not raised on platforms)
- Top-loading machines that are hard to reach into
- Detergents and supplies stored out of easy reach
- Poor lighting or ventilation

**Garage / Basement**
- Insufficient overhead lighting
- Slippery flooring without non-slip mats
- Tools and chemicals stored unsafely or at unreachable heights
- Missing railings on steps
- Blocked pathways to car and storage areas

**Outdoor Areas**
- Uneven or cracked walkways
- Inadequate path lighting
- Missing railings on outdoor steps
- Slippery surfaces on decks and patios
- Hoses, garden tools, or obstacles across walkways

Return an empty array ONLY if you truly cannot identify any room or area in the image. For any recognizable home environment, you should be able to identify at least a few potential hazards or areas for improvement. Be thorough and proactive — look for both obvious and subtle risks.`;

    const messages: any[] = [
      { role: "system", content: systemPrompt },
    ];

    if (images.length > 0) {
      const contentParts: any[] = [
        {
          type: "text",
          text: `Analyze these ${images.length} image(s) for home safety and fall-risk hazards. Be very thorough — identify each room type and check ALL relevant hazard categories. Even if spaces look generally safe, look for subtle issues like handle types, lighting quality, pathway widths, and accessibility concerns. Combine all findings into one comprehensive list. Return your findings.`,
        },
      ];
      for (const img of images) {
        contentParts.push({
          type: "image_url",
          image_url: { url: `data:image/jpeg;base64,${img}` },
        });
      }
      messages.push({ role: "user", content: contentParts });
    } else {
      messages.push({
        role: "user",
        content: "No image was provided. Return example hazards for a typical home assessment.",
      });
    }

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          temperature: 0.7,
          messages,
          tools: [
            {
              type: "function",
              function: {
                name: "report_hazards",
                description: "Report identified home safety hazards",
                parameters: {
                  type: "object",
                  properties: {
                    hazards: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          title: { type: "string" },
                          room: { type: "string" },
                          severity: {
                            type: "string",
                            enum: ["high", "medium", "low"],
                          },
                          description: { type: "string" },
                          recommendation: { type: "string" },
                        },
                        required: [
                          "title",
                          "room",
                          "severity",
                          "description",
                          "recommendation",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["hazards"],
                  additionalProperties: false,
                },
              },
            },
          ],
          tool_choice: {
            type: "function",
            function: { name: "report_hazards" },
          },
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI usage limit reached. Please add credits." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const text = await response.text();
      console.error("AI gateway error:", response.status, text);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    
    let hazards = [];
    if (toolCall?.function?.arguments) {
      const parsed = JSON.parse(toolCall.function.arguments);
      hazards = parsed.hazards || [];
    }

    // Add IDs
    hazards = hazards.map((h: any, i: number) => ({ ...h, id: String(i + 1) }));

    return new Response(JSON.stringify({ hazards }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("analyze-home error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
