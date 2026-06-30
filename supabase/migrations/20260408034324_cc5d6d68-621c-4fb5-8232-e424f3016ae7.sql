CREATE TABLE public.holding_cards (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  guardian_name TEXT NOT NULL,
  ward_no TEXT NOT NULL,
  holding_no TEXT NOT NULL,
  village TEXT NOT NULL,
  tax NUMERIC NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_holding_cards_updated_at
  BEFORE UPDATE ON public.holding_cards
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();