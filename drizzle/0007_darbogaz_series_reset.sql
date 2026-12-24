-- Widens the per-series reset check to the fourth series ("Darboğaz", id 'darbogaz').
-- Additive: every existing row ('ai', 'boun', 'guvenlik') still satisfies the new check, so no
-- reader's reset epoch or progress changes. Until it runs, the code works as before for the other
-- series and only a reset of this one is refused. One statement on purpose, as in 0005: the drop
-- and the re-add commit together, and a re-run is harmless. To undo it by hand, delete this
-- series' rows first and put the list of 0005 back.
ALTER TABLE "reading_series_resets"
  DROP CONSTRAINT IF EXISTS "reading_series_resets_series_check",
  ADD CONSTRAINT "reading_series_resets_series_check" CHECK ("series_id" IN ('ai', 'boun', 'guvenlik', 'darbogaz'));
