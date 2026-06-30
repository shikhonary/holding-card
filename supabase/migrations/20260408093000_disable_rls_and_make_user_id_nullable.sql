-- Enable Row Level Security (if not already enabled)
ALTER TABLE public.holding_cards ENABLE ROW LEVEL SECURITY;

-- Drop user_id column completely as it is not needed
ALTER TABLE public.holding_cards DROP COLUMN IF EXISTS user_id;

-- Drop legacy user policies
DROP POLICY IF EXISTS "Users can view their own holding cards" ON public.holding_cards;
DROP POLICY IF EXISTS "Users can create their own holding cards" ON public.holding_cards;
DROP POLICY IF EXISTS "Users can update their own holding cards" ON public.holding_cards;
DROP POLICY IF EXISTS "Users can delete their own holding cards" ON public.holding_cards;
DROP POLICY IF EXISTS "Anyone can view holding cards by id" ON public.holding_cards;

-- Create policies to allow anonymous users to perform all CRUD operations
CREATE POLICY "Anyone can view holding cards"
  ON public.holding_cards FOR SELECT TO anon USING (true);

CREATE POLICY "Anyone can create holding cards"
  ON public.holding_cards FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Anyone can update holding cards"
  ON public.holding_cards FOR UPDATE TO anon USING (true) WITH CHECK (true);

CREATE POLICY "Anyone can delete holding cards"
  ON public.holding_cards FOR DELETE TO anon USING (true);
