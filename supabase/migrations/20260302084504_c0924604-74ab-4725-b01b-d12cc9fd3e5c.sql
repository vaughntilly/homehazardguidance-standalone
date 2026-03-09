-- Table to track scan credits per device
CREATE TABLE public.scan_credits (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id TEXT NOT NULL UNIQUE,
  credits INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.scan_credits ENABLE ROW LEVEL SECURITY;

-- Select only own credits
CREATE POLICY "Select own credits"
  ON public.scan_credits FOR SELECT
  USING (
    device_id = current_setting('request.headers', true)::json->>'x-device-id'
  );

-- Insert only own row
CREATE POLICY "Insert own credits"
  ON public.scan_credits FOR INSERT
  WITH CHECK (
    device_id = current_setting('request.headers', true)::json->>'x-device-id'
  );

-- Update only own row
CREATE POLICY "Update own credits"
  ON public.scan_credits FOR UPDATE
  USING (
    device_id = current_setting('request.headers', true)::json->>'x-device-id'
  )
  WITH CHECK (
    device_id = current_setting('request.headers', true)::json->>'x-device-id'
  );

-- Trigger function to update updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Trigger to apply updated_at on updates
CREATE TRIGGER update_scan_credits_updated_at
  BEFORE UPDATE ON public.scan_credits
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();