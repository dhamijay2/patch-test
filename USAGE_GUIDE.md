# Multiple Patch Sets Selection - User Guide

## Choose a Clinic

The site opens in Westchester mode. Use the clinic selector at the top to switch
to Midtown. Each clinic has its own inventory, locations, and premade series.
Work in each clinic is kept separately while the page remains open, but is lost
on reload unless you save a session.

The Westchester 80 Series includes ammonium persulfate. The app displays a
warning when it is selected; consult your clinic's testing protocol and the
[DermNet reference](https://dermnetnz.org/topics/allergy-to-ammonium-persulfate).

Westchester also has a broader Surgical Series alongside the existing
Surgical Series (Metal). The broader series includes the three corticosteroids
selected for the clinic's preset.

## Add Custom Allergens or Patient Products

Enter a name and, optionally, a location in **Add Custom Allergen or Product**,
then select **Add to Table**. Custom items appear alongside inventory selections;
leave the series unselected to make a custom-only table. Names must be distinct
from the clinic's inventory and other selected items.

Items without a location appear after numbered locations. To remove a custom
item, uncheck it in Available Allergens. Clear All removes custom items as well
as inventory selections. Custom items and their readings remain selected when
you change series, switch clinics and return, or save and reload the session.
Custom items do not have automatically mapped handouts.

## How to Select Multiple Patch Sets

### On Windows/Linux:
1. **Single Click** - Click a series name to select it (single selection)
2. **Hold Ctrl + Click** - Hold Ctrl and click on multiple series to select them all
3. **Hold Shift + Click** - Hold Shift and click to select a range of series

### On Mac:
1. **Single Click** - Click a series name to select it (single selection)
2. **Hold Cmd + Click** - Hold Cmd and click on multiple series to select them all
3. **Hold Shift + Click** - Hold Shift and click to select a range of series

## What Happens When You Select Multiple Series?

When you select multiple patch test series:
- ✅ All allergens from all selected series are combined
- ✅ Allergens are automatically checked/selected
- ✅ Duplicate allergens (appearing in multiple series) appear only once
- ✅ Allergens are sorted by location number in the Generated Patch Test
- ✅ The Collate Handouts feature works with all selected allergens

## Example Workflow

1. **Select multiple series**: Hold Ctrl and click on "Cosmetics" and "Acrylates"
2. **See combined allergens**: The allergen list now shows allergens from both series
3. **Manually adjust if needed**: Uncheck any allergen you don't want to test
4. **Generate patch test**: The patch test now includes allergens from all selected series
5. **Collate handouts**: Click "Collate Handouts" to create a merged PDF with handouts for all positive allergens

## Tips & Tricks

- **Clear selection**: Click the "-- View All / Custom --" option or select nothing to see all allergens
- **Mix and match**: You can manually check/uncheck allergens even after selecting series
- **Check your selection**: Selected series will appear highlighted in the dropdown
- **Save sessions**: Use "Save Session" to remember your multi-series selection for later
- **Avoid losing readings**: Changing the selected series clears inventory selections and interpretations, but keeps custom items and their readings. Save first if you need to keep inventory readings.

## Saving and Loading

Save Session downloads the active clinic's selected series, individual
selections, and Day 2/Day 7 readings. Load Session restores that clinic and its
saved work without replacing the other clinic's in-page work. Older sessions
load as Midtown; their previously selected series cannot be recovered if the
old save file did not record them.
If a saved session used the retired Adhesives+ series, its allergens and
readings are preserved, but that series is removed from the selection.

The generated Site column numbers the selected allergens sequentially;
Location shows the clinic's inventory location. The CSV export uses the same
order and site numbers as the generated table.

Collate Handouts reports positive allergens that have no mapped handout and
asks before continuing with available PDFs. Handout mappings should be reviewed
for clinical appropriateness.

## Visual Indication

When multiple series are selected, the dropdown will show:
- All selected series names highlighted
- A taller dropdown box to accommodate multiple selections
- The selected series will remain visible

## Troubleshooting

**Q: I selected multiple series but I don't see many allergens**
- A: Check the search bar - it might be filtering results. Clear the search to see all allergens.

**Q: Some allergens appear in multiple series - will they be duplicated?**
- A: No! The system automatically removes duplicates. Each allergen appears only once.

**Q: Can I still use the single-series selection?**
- A: Yes! Just click one series or use "-- View All / Custom --" as before.
