-- Allow only @kmitl.ac.th accounts, enforced inside the database.
-- Even if someone calls the Supabase Auth API directly (skipping the website),
-- signing up or changing the email to another domain fails.
-- Run once in Supabase Dashboard > SQL Editor.

create or replace function public.enforce_kmitl_email()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email is null or lower(new.email) not like '%@kmitl.ac.th' then
    raise exception 'Only @kmitl.ac.th email addresses are allowed'
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

drop trigger if exists enforce_kmitl_email on auth.users;

create trigger enforce_kmitl_email
  before insert or update of email on auth.users
  for each row execute function public.enforce_kmitl_email();
