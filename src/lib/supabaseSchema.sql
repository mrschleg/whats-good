-- Pantry Items
create table if not exists pantry_items (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) default auth.uid(),
  name text not null,
  brand text,
  detail text,
  emoji text default '🍽',
  zone text check (zone in ('fridge', 'freezer', 'pantry', 'counter')) not null,
  store text check (store in ('costco', 'weavers_way', 'whole_foods', 'other')) default 'other',
  status text check (status in ('good', 'ok', 'low', 'use_soon')) default 'good',
  status_label text,
  quantity numeric,
  quantity_unit text,
  expiry_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Recipes
create table if not exists recipes (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) default auth.uid(),
  title text not null,
  description text,
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')) not null,
  source text check (source in ('goto', 'spoonacular', 'saved_link')) default 'goto',
  spoonacular_id integer,
  emoji text default '🍽',
  image_url text,
  cook_time_minutes integer,
  default_servings integer default 1,
  instructions text,
  ingredients text[] default '{}',
  created_at timestamptz default now()
);

-- Recipe Ingredients (links recipes to pantry items)
create table if not exists recipe_ingredients (
  id bigint generated always as identity primary key,
  recipe_id bigint references recipes(id) on delete cascade,
  pantry_item_id bigint references pantry_items(id) on delete set null,
  name text not null,
  quantity numeric,
  quantity_unit text,
  notes text
);

-- Prep Items
create table if not exists prep_items (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) default auth.uid(),
  name text not null,
  emoji text default '🍲',
  servings integer default 1,
  date_prepped date default current_date,
  expiry_date date,
  note text,
  used boolean default false,
  created_at timestamptz default now()
);

-- Diary Entries
create table if not exists diary_entries (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) default auth.uid(),
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')) not null,
  recipe_id bigint references recipes(id) on delete set null,
  free_text text,
  note text,
  logged_at timestamptz default now()
);

-- Enable Row Level Security
alter table pantry_items enable row level security;
alter table recipes enable row level security;
alter table recipe_ingredients enable row level security;
alter table prep_items enable row level security;
alter table diary_entries enable row level security;

-- RLS Policies (user can only see/edit their own data)
create policy "Users can manage their own pantry items"
  on pantry_items for all using (auth.uid() = user_id);

create policy "Users can manage their own recipes"
  on recipes for all using (auth.uid() = user_id);

create policy "Users can manage recipe ingredients via recipe ownership"
  on recipe_ingredients for all using (
    exists (select 1 from recipes where recipes.id = recipe_ingredients.recipe_id and recipes.user_id = auth.uid())
  );

create policy "Users can manage their own prep items"
  on prep_items for all using (auth.uid() = user_id);

create policy "Users can manage their own diary entries"
  on diary_entries for all using (auth.uid() = user_id);
