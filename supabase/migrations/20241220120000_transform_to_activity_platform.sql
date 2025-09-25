-- Transform database from therapy platform to activity discovery platform
-- Migration: Transform to Find My Outlet Platform

-- 1. First, drop the existing constraint to allow updates
ALTER TABLE public.profiles 
DROP CONSTRAINT IF EXISTS profiles_user_type_check;

-- 2. Update existing user types to match new platform
UPDATE public.profiles 
SET user_type = CASE 
  WHEN user_type = 'client' THEN 'consumer'
  WHEN user_type = 'therapist' THEN 'business'
  WHEN user_type = 'admin' THEN 'admin'
  ELSE 'consumer'  -- Default any other values to consumer
END;

-- 3. Add the new constraint with updated user types
ALTER TABLE public.profiles 
ADD CONSTRAINT profiles_user_type_check 
CHECK (user_type IN ('consumer', 'business', 'admin'));

-- 4. Add new fields to profiles for activity platform
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS location TEXT,
ADD COLUMN IF NOT EXISTS interests TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS wellness_goals TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS is_private BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS business_name TEXT,
ADD COLUMN IF NOT EXISTS website TEXT,
ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS rating DECIMAL(3,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS review_count INTEGER DEFAULT 0;

-- 5. Create activities table
CREATE TABLE IF NOT EXISTS public.activities (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('stress-relief', 'depression-support', 'community', 'physical-wellness', 'creative-expression')),
  location TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  max_participants INTEGER,
  image_url TEXT,
  tags TEXT[] DEFAULT '{}',
  is_online BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 6. Create activity_availability table
CREATE TABLE IF NOT EXISTS public.activity_availability (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  activity_id UUID NOT NULL REFERENCES public.activities(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 7. Create bookings table (replaces appointments)
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  consumer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  activity_id UUID NOT NULL REFERENCES public.activities(id) ON DELETE CASCADE,
  business_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed', 'no_show')),
  price DECIMAL(10,2) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 8. Create check_ins table
CREATE TABLE IF NOT EXISTS public.check_ins (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  mood TEXT NOT NULL CHECK (mood IN ('happy', 'neutral', 'sad', 'anxious', 'stressed')),
  energy_level INTEGER NOT NULL CHECK (energy_level >= 1 AND energy_level <= 10),
  focus_level INTEGER NOT NULL CHECK (focus_level >= 1 AND focus_level <= 10),
  stress_level INTEGER NOT NULL CHECK (stress_level >= 1 AND stress_level <= 10),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, date)
);

-- 9. Create wellness_goals table
CREATE TABLE IF NOT EXISTS public.wellness_goals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL CHECK (category IN ('wellness', 'activity', 'social', 'personal')),
  target_date DATE,
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 10. Create meetups table
CREATE TABLE IF NOT EXISTS public.meetups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  organizer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  location TEXT NOT NULL,
  max_attendees INTEGER,
  current_attendees INTEGER DEFAULT 0,
  price DECIMAL(10,2) DEFAULT 0,
  is_online BOOLEAN DEFAULT false,
  tags TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 11. Create meetup_attendees table
CREATE TABLE IF NOT EXISTS public.meetup_attendees (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  meetup_id UUID NOT NULL REFERENCES public.meetups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'attending' CHECK (status IN ('attending', 'maybe', 'not_attending')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(meetup_id, user_id)
);

-- 12. Create groups table
CREATE TABLE IF NOT EXISTS public.groups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  organizer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  is_private BOOLEAN DEFAULT false,
  member_count INTEGER DEFAULT 0,
  tags TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 13. Create group_members table
CREATE TABLE IF NOT EXISTS public.group_members (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID NOT NULL REFERENCES public.groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'moderator', 'member')),
  joined_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(group_id, user_id)
);

-- 14. Create community_posts table
CREATE TABLE IF NOT EXISTS public.community_posts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  group_id UUID REFERENCES public.groups(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  like_count INTEGER DEFAULT 0,
  comment_count INTEGER DEFAULT 0,
  is_pinned BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 15. Create post_likes table
CREATE TABLE IF NOT EXISTS public.post_likes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID NOT NULL REFERENCES public.community_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(post_id, user_id)
);

-- 16. Create post_comments table
CREATE TABLE IF NOT EXISTS public.post_comments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID NOT NULL REFERENCES public.community_posts(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 17. Create business_verification table
CREATE TABLE IF NOT EXISTS public.business_verification (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  license_number TEXT,
  license_state TEXT,
  insurance_provider TEXT,
  insurance_policy_number TEXT,
  background_check_completed BOOLEAN DEFAULT false,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  verified_at TIMESTAMP WITH TIME ZONE,
  rejection_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 18. Create reviews table
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  reviewer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  business_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  activity_id UUID REFERENCES public.activities(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT,
  content TEXT,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on new tables
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.check_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wellness_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meetups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meetup_attendees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_verification ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for activities
CREATE POLICY "Anyone can view active activities" 
ON public.activities FOR SELECT 
USING (is_active = true);

CREATE POLICY "Businesses can manage their own activities" 
ON public.activities FOR ALL 
USING (business_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for activity_availability
CREATE POLICY "Anyone can view activity availability" 
ON public.activity_availability FOR SELECT 
USING (true);

CREATE POLICY "Businesses can manage their activity availability" 
ON public.activity_availability FOR ALL 
USING (activity_id IN (
  SELECT id FROM public.activities 
  WHERE business_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid())
));

-- Create RLS policies for bookings
CREATE POLICY "Users can view their own bookings" 
ON public.bookings FOR SELECT 
USING (consumer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()) 
       OR business_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Consumers can create bookings" 
ON public.bookings FOR INSERT 
WITH CHECK (consumer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Users can update their own bookings" 
ON public.bookings FOR UPDATE 
USING (consumer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()) 
       OR business_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for check_ins
CREATE POLICY "Users can manage their own check-ins" 
ON public.check_ins FOR ALL 
USING (user_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for wellness_goals
CREATE POLICY "Users can manage their own wellness goals" 
ON public.wellness_goals FOR ALL 
USING (user_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for meetups
CREATE POLICY "Anyone can view active meetups" 
ON public.meetups FOR SELECT 
USING (is_active = true);

CREATE POLICY "Users can create meetups" 
ON public.meetups FOR INSERT 
WITH CHECK (organizer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Organizers can manage their meetups" 
ON public.meetups FOR UPDATE 
USING (organizer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for meetup_attendees
CREATE POLICY "Users can view meetup attendees" 
ON public.meetup_attendees FOR SELECT 
USING (true);

CREATE POLICY "Users can manage their own meetup attendance" 
ON public.meetup_attendees FOR ALL 
USING (user_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for groups
CREATE POLICY "Anyone can view public groups" 
ON public.groups FOR SELECT 
USING (is_private = false OR is_active = true);

CREATE POLICY "Users can create groups" 
ON public.groups FOR INSERT 
WITH CHECK (organizer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Organizers can manage their groups" 
ON public.groups FOR UPDATE 
USING (organizer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for group_members
CREATE POLICY "Group members can view group membership" 
ON public.group_members FOR SELECT 
USING (user_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()) 
       OR group_id IN (SELECT id FROM public.groups WHERE organizer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid())));

CREATE POLICY "Users can join/leave groups" 
ON public.group_members FOR ALL 
USING (user_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for community_posts
CREATE POLICY "Anyone can view community posts" 
ON public.community_posts FOR SELECT 
USING (true);

CREATE POLICY "Users can create posts" 
ON public.community_posts FOR INSERT 
WITH CHECK (author_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Authors can manage their posts" 
ON public.community_posts FOR UPDATE 
USING (author_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for post_likes
CREATE POLICY "Users can view post likes" 
ON public.post_likes FOR SELECT 
USING (true);

CREATE POLICY "Users can manage their own likes" 
ON public.post_likes FOR ALL 
USING (user_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for post_comments
CREATE POLICY "Anyone can view post comments" 
ON public.post_comments FOR SELECT 
USING (true);

CREATE POLICY "Users can create comments" 
ON public.post_comments FOR INSERT 
WITH CHECK (author_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Authors can manage their comments" 
ON public.post_comments FOR UPDATE 
USING (author_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for business_verification
CREATE POLICY "Businesses can view their own verification" 
ON public.business_verification FOR SELECT 
USING (business_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Businesses can create verification requests" 
ON public.business_verification FOR INSERT 
WITH CHECK (business_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create RLS policies for reviews
CREATE POLICY "Anyone can view reviews" 
ON public.reviews FOR SELECT 
USING (true);

CREATE POLICY "Users can create reviews" 
ON public.reviews FOR INSERT 
WITH CHECK (reviewer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Reviewers can manage their reviews" 
ON public.reviews FOR UPDATE 
USING (reviewer_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- Create triggers for new tables
CREATE TRIGGER update_activities_updated_at BEFORE UPDATE ON public.activities FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_activity_availability_updated_at BEFORE UPDATE ON public.activity_availability FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_check_ins_updated_at BEFORE UPDATE ON public.check_ins FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_wellness_goals_updated_at BEFORE UPDATE ON public.wellness_goals FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_meetups_updated_at BEFORE UPDATE ON public.meetups FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_groups_updated_at BEFORE UPDATE ON public.groups FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_community_posts_updated_at BEFORE UPDATE ON public.community_posts FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_post_comments_updated_at BEFORE UPDATE ON public.post_comments FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_business_verification_updated_at BEFORE UPDATE ON public.business_verification FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON public.reviews FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_activities_business_id ON public.activities(business_id);
CREATE INDEX idx_activities_category ON public.activities(category);
CREATE INDEX idx_activities_location ON public.activities(location);
CREATE INDEX idx_activities_is_active ON public.activities(is_active);
CREATE INDEX idx_activity_availability_activity_id ON public.activity_availability(activity_id);
CREATE INDEX idx_bookings_consumer_id ON public.bookings(consumer_id);
CREATE INDEX idx_bookings_activity_id ON public.bookings(activity_id);
CREATE INDEX idx_bookings_business_id ON public.bookings(business_id);
CREATE INDEX idx_bookings_scheduled_at ON public.bookings(scheduled_at);
CREATE INDEX idx_check_ins_user_id ON public.check_ins(user_id);
CREATE INDEX idx_check_ins_date ON public.check_ins(date);
CREATE INDEX idx_wellness_goals_user_id ON public.wellness_goals(user_id);
CREATE INDEX idx_meetups_organizer_id ON public.meetups(organizer_id);
CREATE INDEX idx_meetups_date ON public.meetups(date);
CREATE INDEX idx_meetup_attendees_meetup_id ON public.meetup_attendees(meetup_id);
CREATE INDEX idx_meetup_attendees_user_id ON public.meetup_attendees(user_id);
CREATE INDEX idx_groups_organizer_id ON public.groups(organizer_id);
CREATE INDEX idx_group_members_group_id ON public.group_members(group_id);
CREATE INDEX idx_group_members_user_id ON public.group_members(user_id);
CREATE INDEX idx_community_posts_author_id ON public.community_posts(author_id);
CREATE INDEX idx_community_posts_group_id ON public.community_posts(group_id);
CREATE INDEX idx_post_likes_post_id ON public.post_likes(post_id);
CREATE INDEX idx_post_comments_post_id ON public.post_comments(post_id);
CREATE INDEX idx_business_verification_business_id ON public.business_verification(business_id);
CREATE INDEX idx_reviews_business_id ON public.reviews(business_id);
CREATE INDEX idx_reviews_activity_id ON public.reviews(activity_id);

-- Update the handle_new_user function to support new user types
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, user_type, first_name, last_name, email)
  VALUES (
    NEW.id,
    CASE 
      WHEN COALESCE(NEW.raw_user_meta_data->>'user_type', 'consumer') = 'client' THEN 'consumer'
      WHEN COALESCE(NEW.raw_user_meta_data->>'user_type', 'consumer') = 'therapist' THEN 'business'
      ELSE COALESCE(NEW.raw_user_meta_data->>'user_type', 'consumer')
    END,
    COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
    NEW.email
  );
  RETURN NEW;
END;
$$;
