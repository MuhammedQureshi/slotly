-- Reduce the Free monthly allowance while preserving booking behaviour.
begin;

do $$
declare
  v_function regprocedure;
  v_definition text;
  v_old text := 'if v_count >= 100 then raise exception ''monthly_booking_limit_reached''; end if;';
  v_new text := 'if v_count >= 30 then raise exception ''monthly_booking_limit_reached''; end if;';
  v_old_count integer;
  v_new_count integer;
begin
  foreach v_function in array array[
    'public.create_booking_with_limit(uuid,uuid,text,text,text,text,integer,timestamptz,timestamptz)'::regprocedure,
    'public.reschedule_booking_with_limit(uuid,timestamptz,timestamptz)'::regprocedure
  ] loop
    v_definition := pg_get_functiondef(v_function);
    v_old_count := (length(v_definition) - length(replace(v_definition, v_old, ''))) / length(v_old);
    v_new_count := (length(v_definition) - length(replace(v_definition, v_new, ''))) / length(v_new);

    if v_old_count = 1 and v_new_count = 0 then
      execute replace(v_definition, v_old, v_new);
    elsif v_old_count = 0 and v_new_count = 1 then
      null;
    else
      raise exception 'Expected exactly one Free limit check in %', v_function;
    end if;
  end loop;
end;
$$;

commit;
