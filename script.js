document.addEventListener('DOMContentLoaded', () => {
            const collateHandoutsBtn = document.getElementById('collate-handouts');

            // Allergen to PDF mapping (from review)
            const allergenPdfMap = {
                "1,3-Diphenylguanidine 1% pet.": ["DIPHENYLGUANIDINE.pdf"],
                "2-Bromo-2-nitropropane-1,3-diol 0.5% pet.": ["2-BROMO-2-NITROPROPANE-13-DIOLBRONOPOL.pdf", "Formaldehyde_Avoidance_Diet.pdf"],
                "2-Hydroxy-4-methoxybenzophenone (benzophenone-3) 10% pet.": ["BENZOPHENONE-3.pdf"],
                "2-Hydroxyethyl methacrylate 2% pet.": ["2-HYDROXYETHYL_METHACRYLATE.pdf"],
                "2-Mercaptobenzothiazole (MBT) 1% pet.*": ["BENZOTHIAZOLES.pdf"],
                "2-n-Octyl-4-isothiazolin-3-one 0.1% pet.": ["METHYLCHLOROISOTHIAZOLINONE.pdf", "METHYLISOTHIAZOLINONE.pdf"],
                "2-tert-Butyl-4-methoxyphenol (BHA) 2% pet.": ["BUTYLHYDROXYANISOLE.pdf"],
                "4-tert-Butylphenol formaldehyde resin (PTBP) 1% pet.*": ["PARATERTIARY BUTYLPHENOL FORMALDEHYDE RESIN.pdf"],
                "Amidoamine 0.1% aq": ["AMIDOAMINE.pdf"],
                "Bacitracin 20% pet. *": ["BACITRACIN.pdf"],
                "Balsam Peru (Myroxylon pereirae) 25% pet.*": ["BALSAM_OF_PERU.pdf", "Balsam_of_Peru_Diet.pdf"],
                "Benzocaine 5% pet.": ["BENZOCAINE.pdf"],
                "Benzoic acid (benzolyperoxide) 1% pet.": ["BENZOIC_ACID.pdf", "Benzoic_Acid_Diet.pdf"],
                "Benzyl alcohol 10% soft": ["BENZYL_ALCOHOL.pdf"],
                "Benzyl salicylate 10% pet.": ["BENZYL_SALICYLATE.pdf"],
                "Budesonide 0.1% pet.*": ["CORTICOSTEROIDS 1.pdf"],
                "Carba mix 3% pet.*": ["CARBA_MIX.pdf"],
                "Chloroxylenol (PCMX) 1% pet.": ["PCMX.pdf"],
                "Cinnamic aldehyde 1% pet": ["CINNAMIC_ALDEHYDE.pdf"],
                "Clobetasol-17-propionate 1% pet.": ["CORTICOSTEROIDS 1.pdf"],
                "Cobalt (II) chloride 1% pet.*": ["COBALT.pdf", "Cobalt_Diet.pdf"],
                "Cocamide DEA (Coconut diethanolamide) 0.5% pet.": ["COCAMIDE_DEA.pdf"],
                "Cocamidopropyl betaine 1% aq.": ["COCAMIDOPROPYL_BETAINE.pdf"],
                "Colophony 20% pet.*": ["COLOPHONY.pdf"],
                "Compositae mix II 5% pet.": ["COMPOSITAE.pdf"],
                "Decyl glucoside 5% pet.": ["DECYL_GLUCOSIDE.pdf"],
                "Desoximetasone 1% pet.": ["CORTICOSTEROIDS 1.pdf"],
                "Diazolidinyl urea 1% pet.*": ["Formaldehyde_Avoidance_Diet.pdf", "DIAZOLIDINYL_UREA.pdf"],
                "Dibucaine hydrochloride 2.5% pet": ["ANESTHETICS.pdf"],
                "Disperse blue 106/124 mix 1.0% pet.*": ["DISPERSE_BLUE_MIX.pdf"],
                "Disperse orange 3 1% pet.": ["DISPERSE_ORANGE_DYE.pdf"],
                "Disperse yellow 3 1% pet.": ["DISPERSE_YELLOW_DYE.pdf"],
                "DMDM hydantoin 1% pet.": ["Formaldehyde_Avoidance_Diet.pdf", "DMDM_HYDANTOIN.pdf"],
                "Epoxy resin 1% pet.*": ["EPOXY.pdf"],
                "Ethyl acrylate 0.1% pet.": ["ETHYL_ACRYLATE.pdf"],
                "Ethylhexyl salicylate 5% pet.": ["HOMOSALATE.pdf", "HOMOSALATE_.pdf"],
                "Ethylenediamine dihydrochloride 1% pet.*": ["ETHYLENEDIAMINE.pdf"],
                "Ethyleneurea melamine-formaldehyde mix 5% pet.": ["FORMALDEHYDE.pdf", "Formaldehyde_Avoidance_Diet.pdf"],
                "Formaldehyde 2% aq.*": ["FORMALDEHYDE.pdf"],
                "Fragrance mix I 8% pet.*": ["FRAGRANCE_MIX_1.pdf"],
                "Fragrance mix II 14% pet": ["FRAGRANCE_MIX_II.pdf"],
                "Fusidic acid sodium salt 2% pet.": [],
                "Glutaral 0.5% pet.": ["GLUTARALDEHYDE.pdf"],
                "Glyceryl thioglycolate 1% pet.": ["GLYCERYL THIOGLYCOLATE.pdf"],
                "Gold sodium thiosulfate dihydrate 0.5% pet.*": ["GOLD.pdf"],
                "Hydroxyisohexyl 3-cyclohexene carboxaldeyde 5% pet.": ["FRAGRANCE.pdf"],
                "Hydroperoxides of Limonene 0.3% pet.": ["LIMONENE.pdf"],
                "Hydroperoxides of Linalool 1% pet.": ["LINALOOL.pdf"],
                "Imidazolidinyl urea 2% pet.*": ["IMIDAZOLIDINYL_UREA.pdf", "Formaldehyde_Avoidance_Diet.pdf"],
                "Iodopropynyl butylcarbamate 0.2% pet.": ["IODOPROPYNYL BUTYLCARBAMATE.pdf"],
                "Isopropyl myristate 20% pet.": ["isopropyl_myristate.pdf"],
                "Isoamyl p-methoxycinnamate 10% pet.": ["isoamyl_p-methoxycinnamate.pdf"],
                "Lanolin alcohol (Amerchol 101) 50% pet.*": ["LANOLIN.pdf"],
                "Lidocaine 15% pet.": ["LIDOCAINE.pdf"],
                "Mercapto mix 1% pet.*": ["BENZOTHIAZOLES_MERCAPTO_MIX.pdf"],
                "Methyldibromo glutaronitrile 0.5% pet.": ["PHENOXYETHANOL.pdf"],
                "Methyl methacrylate 2% pet.": ["METHYL_METHACRYLATE.pdf"],
                "Methylchloroisothiazolinone/methylisothiazolinone 0.02% aq.*": ["METHYLISOTHIAZOLINONE.pdf"],
                "Methylisothiazolinone 0.2% aq.": ["METHYLISOTHIAZOLINONE.pdf"],
                "Mixed dialkyl thioureas 1% pet.": ["DIALKYL_THIOUREAS.pdf"],
                "Neomycin 20% pet.*": ["NEOMYCIN.pdf"],
                "Nickel sulfate 2.5% pet.*": ["NICKEL.pdf", "Low-Nickel_Diet.pdf"],
                "Oleamidopropyl dimethylamine 0.1% aq.": ["OLEAMIDOPROPYL DIMETHYLAMINE.pdf"],
                "Paraben mix 12% pet. *": ["PARABEN.pdf", "Paraben_Diet.pdf"],
                "Polysorbate 80 5% pet.": ["SORBITAN SESQUIOLEATE.pdf"],
                "Potassium dichromate 0.25% pet.*": ["CHROMATE.pdf", "Chromium_Diet.pdf"],
                "p-Phenylenediamine (PPD) 1% pet.*": ["PARAPHENYLENEDIAMINE.pdf"],
                "Propolis 10% pet.": ["PROPOLIS.pdf"],
                "Propylene glycol 30% aq.": ["PROPYLENE GLYCOL.pdf", "Propylene_Glycol_Diet.pdf"],
                "Quaternium-15 2% pet.": ["QUATERNIUM-15.pdf", "Formaldehyde_Avoidance_Diet.pdf"],
                "Sesquiterpene lactone mix 0.1% pet.": ["SESQUITERPENE LACTONES.pdf"],
                "Tea tree oil 5% pet.": ["TEA TREE OIL.pdf"],
                "Textile dye mix 6.6% pet.": ["TEXTILE_DYES.pdf"],
                "Thimerosal 0.1% pet.": ["Thimerosal.pdf"],
                "Thiuram mix 1% pet.*": ["THIURAM MIX.pdf"],
                "Tixocortol-21-pivalate 1% pet.*": ["CORTICOSTEROIDS 1.pdf"],
                "Tocopherol 100%": ["VITAMIN E.pdf"],
                "Toluenesulfonamide formaldehyde resin 10%": ["TOSYLAMIDE FORMALDEHYDE RESIN.pdf", "Formaldehyde_Avoidance_Diet.pdf"],
                "Triethanolamine 2% pet.": ["TRIETHANOLAMINE.pdf"],
                "Ylang-ylang 2% pet.": ["YLANG YLANG OIL.pdf"],
                "Titanium": []
            };

            collateHandoutsBtn.addEventListener('click', () => {
                // Find positive allergens
                const positives = Object.entries(selectionState)
                    .filter(([name, state]) => {
                        return [state.day2, state.day7].some(val => val === '1+' || val === '2+' || val === '3+');
                    })
                    .map(([name]) => name);

                const handoutsFor = name => {
                    if (selectionState[name].custom) return [];
                    if (currentClinic === 'midtown') return allergenPdfMap[name] || [];
                    const allergen = westchesterInventory.find(item => item.name === name);
                    return allergen ? westchesterHandouts[allergen.code] || [] : [];
                };
                const missingHandouts = positives.filter(name => handoutsFor(name).length === 0);
                const pdfs = Array.from(new Set(positives.flatMap(handoutsFor)));

                if (pdfs.length === 0) {
                    alert(missingHandouts.length
                        ? `No mapped handouts for:\n${missingHandouts.join('\n')}`
                        : 'No positive allergens with mapped handouts.');
                    return;
                }
                if (missingHandouts.length && !confirm(
                    `No mapped handouts for:\n${missingHandouts.join('\n')}\n\nContinue with available handouts?`
                )) return;

                // Fetch and merge PDFs using PDF-lib (correct async usage)
                (async () => {
                    try {
                        const buffers = await Promise.all(
                            pdfs.map(pdf => fetch(`patch test handouts/${pdf}`).then(r => {
                                if (!r.ok) throw new Error(`Failed to fetch ${pdf}`);
                                return r.arrayBuffer();
                            }))
                        );
                        const mergedPdf = await PDFLib.PDFDocument.create();
                        for (const buffer of buffers) {
                            const pdfDoc = await PDFLib.PDFDocument.load(buffer);
                            const pages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
                            pages.forEach(page => mergedPdf.addPage(page));
                        }
                        const mergedBytes = await mergedPdf.save();
                        const blob = new Blob([mergedBytes], { type: 'application/pdf' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'collated-handouts.pdf';
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                    } catch (err) {
                        alert('Failed to collate PDFs. Some handouts may be missing or inaccessible.');
                        console.error(err);
                    }
                })();
            });
        const exportPngBtn = document.getElementById('export-png-btn');
        const exportRtfBtn = document.getElementById('export-rtf-btn');
        // Export table as PNG (copy to clipboard)
        exportPngBtn.addEventListener('click', () => {
            const printArea = document.getElementById('print-area');
            if (!printArea) return;
            html2canvas(printArea).then(canvas => {
                canvas.toBlob(blob => {
                    const item = new ClipboardItem({ 'image/png': blob });
                    navigator.clipboard.write([item]).then(() => {
                        exportPngBtn.textContent = "Copied PNG!";
                        setTimeout(() => exportPngBtn.textContent = "Export as PNG", 2000);
                    }, () => {
                        alert("Failed to copy PNG to clipboard.");
                    });
                });
            });
        });

        // Export table as RTF (copy to clipboard)
        exportRtfBtn.addEventListener('click', () => {
            const rows = Array.from(testTbody.querySelectorAll('tr'));
            if (rows.length === 0) {
                alert("No allergens selected!");
                return;
            }
            const escapeRtf = value => value.replace(/[\\{}]|[^\x20-\x7e]/g, char => {
                if (/[\\{}]/.test(char)) return `\\${char}`;
                const code = char.charCodeAt(0);
                return `\\u${code > 32767 ? code - 65536 : code}?`;
            });
            let rtf = '{\\rtf1\\ansi\\deff0\n';
            rtf += '{\\b Site}\\tab {\\b Allergen Name}\\tab {\\b Location}';
            if (showDay2Check.checked) rtf += '\\tab {\\b Day 2}';
            if (showDay7Check.checked) rtf += '\\tab {\\b Day 7}';
            rtf += '\\par\n';
            let siteNum = 1;
            rows.forEach((tr, idx) => {
                const cells = Array.from(tr.querySelectorAll('td'));
                rtf += `${siteNum}\\tab ${escapeRtf(cells[1].textContent)}\\tab ${escapeRtf(cells[2].textContent)}`;
                let cellIdx = 3;
                if (showDay2Check.checked) {
                    rtf += `\\tab ${escapeRtf(cells[cellIdx].querySelector('select').value)}`;
                    cellIdx++;
                }
                if (showDay7Check.checked) {
                    rtf += `\\tab ${escapeRtf(cells[cellIdx].querySelector('select').value)}`;
                }
                rtf += '\\par\n';
                siteNum++;
            });
            rtf += '}';
            // Copy RTF to clipboard, fallback to plain text if not supported
            if (window.ClipboardItem && navigator.clipboard) {
                const rtfBlob = new Blob([rtf], { type: 'text/rtf' });
                const data = [new ClipboardItem({ 'text/rtf': rtfBlob })];
                navigator.clipboard.write(data).then(() => {
                    exportRtfBtn.textContent = "Copied RTF!";
                    setTimeout(() => exportRtfBtn.textContent = "Export as RTF", 2000);
                }, () => {
                    // Fallback: copy as plain text table
                    let plain = 'Site\tAllergen Name\tLocation';
                    if (showDay2Check.checked) plain += '\tDay 2';
                    if (showDay7Check.checked) plain += '\tDay 7';
                    plain += '\n';
                    let siteNum = 1;
                    rows.forEach((tr, idx) => {
                        const cells = Array.from(tr.querySelectorAll('td'));
                        plain += `${siteNum}\t${cells[1].textContent}\t${cells[2].textContent}`;
                        let cellIdx = 3;
                        if (showDay2Check.checked) {
                            plain += `\t${cells[cellIdx].querySelector('select').value}`;
                            cellIdx++;
                        }
                        if (showDay7Check.checked) {
                            plain += `\t${cells[cellIdx].querySelector('select').value}`;
                        }
                        plain += '\n';
                        siteNum++;
                    });
                    navigator.clipboard.writeText(plain).then(() => {
                        exportRtfBtn.textContent = "Copied as Text!";
                        setTimeout(() => exportRtfBtn.textContent = "Export as RTF", 2000);
                    }, () => {
                        alert("Failed to copy RTF or text to clipboard.");
                    });
                });
            } else {
                alert("Clipboard API not supported for RTF. Try copying as text instead.");
            }
        });
    const seriesSelect = document.getElementById('series-select');
    const searchInput = document.getElementById('search-input');
    const clearSearchBtn = document.getElementById('clear-search');
    const customAllergenForm = document.getElementById('custom-allergen-form');
    const customNameInput = document.getElementById('custom-name');
    const customLocationInput = document.getElementById('custom-location');
    const allergenTbody = document.getElementById('allergen-tbody');
    const testTbody = document.getElementById('test-tbody');
    const testHeaderRow = document.getElementById('test-header-row');
    const clearBtn = document.getElementById('clear-all');
    const printBtn = document.getElementById('print-test');
    const exportListBtn = document.getElementById('export-list');
        // Export selected allergens and interpretations as CSV
        exportListBtn.addEventListener('click', () => {
            const selectedList = getSortedSelections();
            if (selectedList.length === 0) {
                alert("No allergens selected!");
                return;
            }
            let csv = 'Site,Allergen Name,Location';
            if (showDay2Check.checked) csv += ',Day 2';
            if (showDay7Check.checked) csv += ',Day 7';
            csv += '\n';
            const csvField = (value, alwaysQuote = false) => {
                const text = String(value);
                return alwaysQuote || /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
            };
            let siteNum = 1;
            selectedList.forEach(allergen => {
                const fields = [siteNum, csvField(allergen.name, true), csvField(allergen.location)];
                if (showDay2Check.checked) fields.push(csvField(allergen.day2 || '', true));
                if (showDay7Check.checked) fields.push(csvField(allergen.day7 || '', true));
                csv += fields.join(',') + '\n';
                siteNum++;
            });
            const blob = new Blob([csv], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'patch-test-list.csv';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    const saveSessionBtn = document.getElementById('save-session');
    const loadSessionBtn = document.getElementById('load-session');
    const loadInput = document.getElementById('load-input');
    
    const showDay2Check = document.getElementById('show-day2');
    const showDay7Check = document.getElementById('show-day7');
    const copyNarrativeBtn = document.getElementById('copy-narrative-btn');

    const clinicInputs = document.querySelectorAll('input[name="clinic"]');
    let currentClinic = 'westchester';
    const clinicStates = {};
    
    // Data structure for selections: { name: { day2: 'Normal', day7: 'Normal' } }
    let selectionState = Object.create(null);

    const INTERPRETATIONS = [
        "Normal",
        "1+",
        "2+",
        "3+",
        "Indeterminate/Questionable"
    ];

    function getClinicSeries(clinic = currentClinic) {
        return clinic === 'midtown' ? allergenData : westchesterAllergenData;
    }

    function getSelectedSeries() {
        return Array.from(seriesSelect.selectedOptions)
            .map(option => option.value)
            .filter(Boolean);
    }

    function populateSeries(selectedSeries = []) {
        seriesSelect.innerHTML = '<option value="">-- View All / Custom --</option>';
        Object.keys(getClinicSeries())
            .filter(name => name !== 'entire 80' && name !== 'AD Series' && name !== 'Adhesives+')
            .forEach(name => {
                const option = document.createElement('option');
                option.value = name;
                option.textContent = name;
                option.selected = selectedSeries.includes(name);
                seriesSelect.appendChild(option);
            });
    }

    function captureClinicState() {
        return {
            selectedSeries: getSelectedSeries(),
            selectionState,
            showDay2: showDay2Check.checked,
            showDay7: showDay7Check.checked,
            search: searchInput.value,
            customName: customNameInput.value,
            customLocation: customLocationInput.value
        };
    }

    function restoreClinicState(state) {
        selectionState = state.selectionState;
        showDay2Check.checked = state.showDay2;
        showDay7Check.checked = state.showDay7;
        searchInput.value = state.search;
        clearSearchBtn.style.display = state.search ? 'block' : 'none';
        customNameInput.value = state.customName;
        customLocationInput.value = state.customLocation;
        populateSeries(state.selectedSeries);
        renderAllergens();
        updateGeneratedTest();
    }

    function emptyClinicState() {
        return {
            selectedSeries: [], selectionState: Object.create(null), showDay2: false, showDay7: false,
            search: '', customName: '', customLocation: ''
        };
    }

    // Helper to get all unique allergens across all series
    function getAllAvailableAllergens(clinic = currentClinic) {
        const uniqueAllergens = new Map();
        Object.values(getClinicSeries(clinic)).forEach(series => {
            series.forEach(allergen => {
                if (!uniqueAllergens.has(allergen.name)) {
                    uniqueAllergens.set(allergen.name, allergen);
                }
            });
        });
        return Array.from(uniqueAllergens.values());
    }

    function escapeHtml(value) {
        return value.replace(/[&<>"']/g, char => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[char]);
    }

    // Initialize series select
    function init() {
        restoreClinicState(emptyClinicState());
    }

    function renderAllergens() {
        allergenTbody.innerHTML = '';
        
        // Get selected series from the multiple select
        const selectedSeries = Array.from(seriesSelect.selectedOptions).map(opt => opt.value);
        let allergens = [];
        
        // If no series selected or only "--View All / Custom--" is selected, show all
        if (selectedSeries.length === 0 || (selectedSeries.length === 1 && selectedSeries[0] === '')) {
            allergens = getAllAvailableAllergens();
        } else {
            // Combine allergens from all selected series
            const allergenMap = new Map();
            selectedSeries.forEach(series => {
                if (series !== '' && getClinicSeries()[series]) {
                    getClinicSeries()[series].forEach(allergen => {
                        allergenMap.set(allergen.name, allergen);
                    });
                }
            });
            allergens = Array.from(allergenMap.values());
        }
        Object.entries(selectionState).forEach(([name, state]) => {
            if (state.custom) allergens.push({ name, location: state.location, custom: true });
        });
        
        const searchTerm = searchInput.value.toLowerCase();

        allergens.forEach(allergen => {
            if (allergen.name.toLowerCase().includes(searchTerm) ||
                allergen.location.toLowerCase().includes(searchTerm) ||
                (allergen.code && allergen.code.toLowerCase().includes(searchTerm))) {
                
                const tr = document.createElement('tr');
                const isSelected = Object.prototype.hasOwnProperty.call(selectionState, allergen.name);
                if (isSelected) tr.classList.add('selected');

                tr.innerHTML = `
                    <td><input type="checkbox" ${isSelected ? 'checked' : ''}></td>
                    <td>${escapeHtml(allergen.name)}${allergen.custom ? '<span class="custom-indicator">(Custom)</span>' : ''}</td>
                    <td>${escapeHtml(allergen.location)}</td>
                `;

                tr.querySelector('input').addEventListener('change', (e) => {
                    if (e.target.checked) {
                        selectionState[allergen.name] = { day2: 'Normal', day7: 'Normal', location: allergen.location };
                        tr.classList.add('selected');
                    } else {
                        delete selectionState[allergen.name];
                        tr.classList.remove('selected');
                        if (allergen.custom) renderAllergens();
                    }
                    updateGeneratedTest();
                });

                allergenTbody.appendChild(tr);
            }
        });
    }

    function getSortedSelections() {
        return Object.keys(selectionState).map(name => ({
            ...selectionState[name],
            name: name
        })).sort((a, b) => {
            const blankA = !a.location.trim();
            const blankB = !b.location.trim();
            if (blankA !== blankB) return blankA ? 1 : -1;
            const locA = parseInt(a.location, 10);
            const locB = parseInt(b.location, 10);
            if (Number.isNaN(locA) !== Number.isNaN(locB)) return Number.isNaN(locA) ? 1 : -1;
            if (!Number.isNaN(locA) && locA !== locB) return locA - locB;
            if (Number.isNaN(locA) && !blankA) {
                const locationOrder = a.location.localeCompare(b.location);
                if (locationOrder) return locationOrder;
            }
            return a.name.localeCompare(b.name);
        });
    }

    function updateGeneratedTest() {
        document.getElementById('ammonium-warning').hidden =
            currentClinic !== 'westchester' ||
            !Object.prototype.hasOwnProperty.call(selectionState, 'Ammonium persulfate');

        // Update Headers
        testHeaderRow.innerHTML = '<th>Site</th><th>Allergen Name</th><th>Location</th>';
        if (showDay2Check.checked) testHeaderRow.innerHTML += '<th>Day 2</th>';
        if (showDay7Check.checked) testHeaderRow.innerHTML += '<th>Day 7</th>';

        testTbody.innerHTML = '';
        
        const selectedList = getSortedSelections();

        let siteNum = 1;
        selectedList.forEach(allergen => {
            const tr = document.createElement('tr');
            const currentSite = siteNum++;
            
            let rowHtml = `
                <td>${currentSite}</td>
                <td>${escapeHtml(allergen.name)}</td>
                <td>${escapeHtml(allergen.location)}</td>
            `;

            if (showDay2Check.checked) {
                rowHtml += `<td>${createInterpretationSelect('day2')}</td>`;
            }
            if (showDay7Check.checked) {
                rowHtml += `<td>${createInterpretationSelect('day7')}</td>`;
            }

            tr.innerHTML = rowHtml;
            testTbody.appendChild(tr);

            // Re-attach observers to selects
            tr.querySelectorAll('select').forEach(sel => {
                sel.value = allergen[sel.dataset.day];
                sel.addEventListener('change', (e) => {
                    selectionState[allergen.name][e.target.dataset.day] = e.target.value;
                });
            });
        });
    }

    function createInterpretationSelect(day) {
        let options = INTERPRETATIONS.map(opt => `<option value="${opt}">${opt}</option>`).join('');
        return `<select class="interpretation-select" data-day="${day}">${options}</select>`;
    }

    const copyTableBtn = document.getElementById('copy-table-btn');
    
    copyTableBtn.addEventListener('click', () => {
        const rows = Array.from(testTbody.querySelectorAll('tr'));
        if (rows.length === 0) {
            alert("No allergens selected!");
            return;
        }

        const d2Active = showDay2Check.checked;
        const d7Active = showDay7Check.checked;

        let htmlTable = `
            <table cellpadding="0" cellspacing="0" style="border-collapse: collapse; width: 100%; font-family: Arial, sans-serif; font-size: 9pt; line-height: 1; border: none;">
                <thead>
                    <tr style="background-color: #3498db; color: white; mso-line-height-rule: exactly;">
                        <th style="border: 0.5pt solid #000; padding: 2px; text-align: left;">Site</th>
                        <th style="border: 0.5pt solid #000; padding: 2px; text-align: left;">Allergen Name</th>
                        <th style="border: 0.5pt solid #000; padding: 2px; text-align: left;">Location</th>
                        ${d2Active ? '<th style="border: 0.5pt solid #000; padding: 2px;">Day 2</th>' : ''}
                        ${d7Active ? '<th style="border: 0.5pt solid #000; padding: 2px;">Day 7</th>' : ''}
                    </tr>
                </thead>
                <tbody>
        `;

        rows.forEach((tr, index) => {
            const cells = Array.from(tr.querySelectorAll('td'));
            const bgColor = (index % 2 === 0) ? "#ffffff" : "#f2f2f2";
            
            htmlTable += `<tr style="background-color: ${bgColor}; mso-line-height-rule: exactly;">`;
            htmlTable += `<td style="border: 0.5pt solid #000; padding: 1px 2px; white-space: nowrap;">${escapeHtml(cells[0].textContent)}</td>`;
            htmlTable += `<td style="border: 0.5pt solid #000; padding: 1px 2px;">${escapeHtml(cells[1].textContent)}</td>`;
            htmlTable += `<td style="border: 0.5pt solid #000; padding: 1px 2px; white-space: nowrap;">${escapeHtml(cells[2].textContent)}</td>`;
            
            if (d2Active) {
                const val = cells[3].querySelector('select').value;
                htmlTable += `<td style="border: 0.5pt solid #000; padding: 1px 2px;">${val}</td>`;
            }
            if (d7Active) {
                const cellIdx = d2Active ? 4 : 3;
                const val = cells[cellIdx].querySelector('select').value;
                htmlTable += `<td style="border: 0.5pt solid #000; padding: 1px 2px;">${val}</td>`;
            }
            htmlTable += `</tr>`;
        });

        htmlTable += '</tbody></table>';
        copyRichText(htmlTable);
    });

    copyNarrativeBtn.addEventListener('click', () => {
        const allergens = Object.keys(selectionState);
        if (allergens.length === 0) {
            alert("No allergens selected!");
            return;
        }

        const d2Active = showDay2Check.checked;
        const d7Active = showDay7Check.checked;
        
        const abnormalities = [];
        
        allergens.forEach(name => {
            const state = selectionState[name];
            const isAbnormalD2 = d2Active && state.day2 !== 'Normal';
            const isAbnormalD7 = d7Active && state.day7 !== 'Normal';
            
            if (isAbnormalD2 || isAbnormalD7) {
                let note = `${name}`;
                if (isAbnormalD2 && isAbnormalD7) {
                    note += `: ${state.day2} (Day 2), ${state.day7} (Day 7)`;
                } else if (isAbnormalD2) {
                    note += `: ${state.day2} (Day 2)`;
                } else if (isAbnormalD7) {
                    note += `: ${state.day7} (Day 7)`;
                }
                abnormalities.push(note);
            }
        });

        let text = "PATCH TEST INTERPRETATION:\n";
        if (abnormalities.length > 0) {
            text += "Abnormal results were identified for the following allergens:\n";
            abnormalities.forEach(a => text += `- ${a}\n`);
            text += "\nThe remainder of the patches applied were normal/negative.";
        } else {
            text += "All patches applied were normal/negative with no abnormal reactions identified.";
        }

        copyToClipboard(text, copyNarrativeBtn, "Copied Narrative!");
    });

    function copyToClipboard(text, btn, successMsg) {
        // Fallback for non-secure contexts or older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        textarea.style.top = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        
        try {
            const successful = document.execCommand('copy');
            if (successful) {
                const originalText = btn.textContent;
                btn.textContent = successMsg;
                setTimeout(() => btn.textContent = originalText, 2000);
            } else {
                throw new Error('execCommand failed');
            }
        } catch (err) {
            // Last resort: try the modern API if standard copy fails
            if (navigator.clipboard) {
                navigator.clipboard.writeText(text).then(() => {
                    const originalText = btn.textContent;
                    btn.textContent = successMsg;
                    setTimeout(() => btn.textContent = originalText, 2000);
                });
            }
        } finally {
            document.body.removeChild(textarea);
        }
    }

    // Toggle helpers
    [showDay2Check, showDay7Check].forEach(check => {
        check.addEventListener('change', updateGeneratedTest);
    });

    function copyRichText(html) {
        const container = document.createElement('div');
        container.innerHTML = html;
        container.style.position = 'fixed';
        container.style.left = '-9999px';
        document.body.appendChild(container);
        const range = document.createRange();
        range.selectNode(container);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try {
            document.execCommand('copy');
            const originalText = copyTableBtn.textContent;
            copyTableBtn.textContent = "Copied Table!";
            setTimeout(() => copyTableBtn.textContent = originalText, 2000);
        } finally {
            selection.removeAllRanges();
            document.body.removeChild(container);
        }
    }

    seriesSelect.addEventListener('change', (e) => {
        const selectedSeries = Array.from(e.target.selectedOptions).map(opt => opt.value);
        
        selectionState = Object.assign(
            Object.create(null),
            Object.fromEntries(Object.entries(selectionState).filter(([, state]) => state.custom))
        );
        
        // If no series selected (empty or only "--View All / Custom--"), show all allergens
        if (selectedSeries.length === 0 || (selectedSeries.length === 1 && selectedSeries[0] === '')) {
            renderAllergens();
            updateGeneratedTest();
            return;
        }
        
        // Combine allergens from all selected series
        const allergenSet = new Map();
        selectedSeries.forEach(series => {
            if (series !== '' && getClinicSeries()[series]) {
                if (series === '80 Series') {
                    getClinicSeries()[series].forEach(a => {
                        if (a.name.toLowerCase() !== 'titanium') {
                            allergenSet.set(a.name, a);
                        }
                    });
                } else {
                    getClinicSeries()[series].forEach(a => {
                        if (a.selected) {
                            allergenSet.set(a.name, a);
                        }
                    });
                }
            }
        });
        
        // Auto-select allergens from selected series
        allergenSet.forEach((allergen, name) => {
            selectionState[name] = { day2: 'Normal', day7: 'Normal', location: allergen.location };
        });
        
        renderAllergens();
        updateGeneratedTest();
    });

    searchInput.addEventListener('input', () => {
        clearSearchBtn.style.display = searchInput.value ? 'block' : 'none';
        renderAllergens();
    });

    customAllergenForm.addEventListener('submit', event => {
        event.preventDefault();
        const name = customNameInput.value.trim();
        const location = customLocationInput.value.trim();
        if (!name) {
            alert('Enter a name for the custom allergen or product.');
            customNameInput.focus();
            return;
        }
        const normalizedName = name.toLowerCase();
        const isDuplicate = getAllAvailableAllergens().some(allergen => allergen.name.toLowerCase() === normalizedName) ||
            Object.keys(selectionState).some(selectedName => selectedName.toLowerCase() === normalizedName);
        if (isDuplicate) {
            alert('An allergen with that name already exists. Use a distinct name for this custom item.');
            customNameInput.focus();
            return;
        }
        selectionState[name] = { day2: 'Normal', day7: 'Normal', location, custom: true };
        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm && !name.toLowerCase().includes(searchTerm) && !location.toLowerCase().includes(searchTerm)) {
            searchInput.value = '';
            clearSearchBtn.style.display = 'none';
        }
        customAllergenForm.reset();
        renderAllergens();
        updateGeneratedTest();
        customNameInput.focus();
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearSearchBtn.style.display = 'none';
        searchInput.focus();
        renderAllergens();
    });

    clearBtn.addEventListener('click', () => {
        selectionState = Object.create(null);
        renderAllergens();
        updateGeneratedTest();
    });

    printBtn.addEventListener('click', () => {
        window.print();
    });

    clinicInputs.forEach(input => {
        input.addEventListener('change', () => {
            if (!input.checked || input.value === currentClinic) return;
            clinicStates[currentClinic] = captureClinicState();
            currentClinic = input.value;
            restoreClinicState(clinicStates[currentClinic] || emptyClinicState());
        });
    });

    saveSessionBtn.addEventListener('click', () => {
        const sessionData = {
            version: 2,
            clinic: currentClinic,
            selectedSeries: getSelectedSeries(),
            selectionState: selectionState,
            showDay2: showDay2Check.checked,
            showDay7: showDay7Check.checked
        };

        const fileName = prompt("Enter a filename for your session:", "patch-test-session") || "patch-test-session";
        const blob = new Blob([JSON.stringify(sessionData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `${fileName}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    loadSessionBtn.addEventListener('click', () => {
        loadInput.click();
    });

    function readSession(data) {
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            throw new Error('Invalid session format.');
        }
        const legacy = data.version === undefined;
        if (!legacy && data.version !== 2) throw new Error('Unsupported session version.');
        const clinic = legacy ? 'midtown' : data.clinic;
        if (clinic !== 'midtown' && clinic !== 'westchester') throw new Error('Invalid clinic.');
        const savedSeries = legacy
            ? (typeof data.currentSeries === 'string' && data.currentSeries ? [data.currentSeries] : [])
            : data.selectedSeries;
        if (!Array.isArray(savedSeries) || savedSeries.some(name =>
            typeof name !== 'string' || name === 'entire 80' || name === 'AD Series' ||
            (name !== 'Adhesives+' && !Object.prototype.hasOwnProperty.call(getClinicSeries(clinic), name)))) {
            throw new Error('Invalid series selection.');
        }
        if (!data.selectionState || typeof data.selectionState !== 'object' || Array.isArray(data.selectionState) ||
            Object.entries(data.selectionState).some(([name, state]) =>
                !name || !state || typeof state !== 'object' || Array.isArray(state) ||
                typeof state.location !== 'string' ||
                (state.custom !== undefined && typeof state.custom !== 'boolean') ||
                !INTERPRETATIONS.includes(state.day2) || !INTERPRETATIONS.includes(state.day7))) {
            throw new Error('Invalid allergen selection or interpretation.');
        }
        const usedNames = new Set(getAllAvailableAllergens(clinic).map(allergen => allergen.name.toLowerCase()));
        Object.entries(data.selectionState).forEach(([name, state]) => {
            if (!state.custom) usedNames.add(name.toLowerCase());
        });
        for (const [name, state] of Object.entries(data.selectionState)) {
            if (state.custom) {
                const normalizedName = name.trim().toLowerCase();
                if (!normalizedName || usedNames.has(normalizedName)) {
                    throw new Error('A custom allergen has a duplicate or empty name.');
                }
                usedNames.add(normalizedName);
            }
        }
        if (typeof data.showDay2 !== 'boolean' || typeof data.showDay7 !== 'boolean') {
            throw new Error('Invalid interpretation modes.');
        }
        return {
            clinic,
            removedAdhesivesPlus: savedSeries.includes('Adhesives+'),
            state: {
                selectedSeries: savedSeries.filter(name => name !== 'Adhesives+'),
                selectionState: Object.assign(Object.create(null), data.selectionState),
                showDay2: data.showDay2,
                showDay7: data.showDay7,
                search: '',
                customName: '',
                customLocation: ''
            }
        };
    }

    loadInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const { clinic, state, removedAdhesivesPlus } = readSession(JSON.parse(event.target.result));
                if (clinic !== currentClinic) clinicStates[currentClinic] = captureClinicState();
                currentClinic = clinic;
                document.querySelector(`input[name="clinic"][value="${clinic}"]`).checked = true;
                clinicStates[clinic] = state;
                restoreClinicState(state);
                alert(removedAdhesivesPlus
                    ? "Session loaded. Adhesives+ is no longer available; saved allergens and readings were preserved."
                    : "Session loaded successfully!");
            } catch (err) {
                console.error("Error loading session:", err);
                alert(`Failed to load session: ${err.message}`);
            } finally {
                loadInput.value = '';
            }
        };
        reader.onerror = () => {
            alert('Failed to read the session file.');
            loadInput.value = '';
        };
        reader.readAsText(file);
    });

    init();
});
