# Outreach scrape log

Last updated: 2026-12-02. Public version: company names, counts and the plan only. Emails, phone numbers and exact payloads are kept in the git-ignored `private-assets/outreach/` folder and in the Outreach dashboard.

## Summary

| Status | Count |
|---|---|
| 1. Submitted, in the dashboard | 185 |
| 2. Scraped and valid, not submitted yet | 0 |
| 3. Scraped but refused by the gate (need a fix) | 20 |

Limits: the 30-a-day and 10-a-call caps were removed in v3.22.3 (2026-12-02). The gate still reads every source page and checks the quote, the company name and the contact. Leads it has no time to check within about 45 seconds come back as not processed and are sent again.

Private files (not in git): `pending-queue.json` in `private-assets/outreach/` holds the exact payloads of leads waiting for a submit (empty now).

## 1. Submitted (in the dashboard): 185

All added on 2026-12-02 through the gate, all "Not contacted": 30 in the first pass (table below), then 137 in a second pass after the caps were removed (listed by group under "1b"), then 18 more from a fifth scrape round (under "1c").

| Client | Audience | Market | Leads |
|---|---|---|---|
| PRIONATION | G (owners, 20 to 200 staff) | Australia | Swift Transport Services, Richers Transport, Freight Assist Australia, Ozwide Freight, Bondwoods Transport, Farlow Transport, MCS Logistics Group, Archie Australia, Freight Systems Australia, Biddo's Transport, TW Logistics, Click 3PL, Finishing Services, KHM Group, Asset Transport, MyFR8, Fulfillworks, International Cargo Express, Century Customs & Freight (19) |
| Epidom | B (restaurant groups) | Australia | edition Hospitality, Darling Group (2) |
| Epidom | B (restaurant groups) | France | Fitz Group, Les Résistants, Groupe Éclore, Ginko Groupe (4) |
| Epidom | D (partners) | Australia | Melbourne Coffee Roasting Co., Coffee for the People Roasting Co, Blume Coffee (3) |
| Epidom | D (partners) | France | Nexco, Compta Resto (2) |

## 2. Scraped and valid, not submitted yet: 0

Nothing is waiting. Every lead that passed the dry run is in the dashboard.

## 1b. Submitted in the second pass: 137

Each one passed the dry run and then the real submit on 2026-12-02 (67 in the first round, 20 in the second, 29 single cafés in the third, 21 in the fourth): 137 sent, 137 accepted, none refused, none left unprocessed.

### Epidom · restaurant groups · Australia (S12) (9)

| Lead | Source page | Submitted |
|---|---|---|
| Ghanem Group | https://ghanemgroup.com.au/ | 2 Dec |
| Scott Pickett Group | https://scottpickettgroup.com.au/contact/ | 2 Dec |
| Grossi Hospitality | https://www.grossi.com.au/ | 2 Dec |
| Commune Group | https://communegroup.com.au/contact/ | 2 Dec |
| Red Rock Venues | https://redrockvenues.com.au/ | 2 Dec |
| Applejack Hospitality | https://www.applejackhospitality.com.au/contact | 2 Dec |
| Fink Group | https://finkgroup.com.au/contact/ | 2 Dec |
| The Boathouse Group | https://www.theboathousegroup.com.au/ | 2 Dec |
| Milieu Hospitality | https://milieuhospitality.com.au/ | 2 Dec |

### Epidom · restaurant groups · France (S13) (6)

| Lead | Source page | Submitted |
|---|---|---|
| Beaumarly | https://www.beaumarly.com/ | 2 Dec |
| Groupe Joulie | https://www.groupe-joulie.com/ | 2 Dec |
| PNY Burger | https://www.pnyburger.com/ | 2 Dec |
| La Nouvelle Garde | https://lanouvellegarde.com/fr/ | 2 Dec |
| Kodawari Ramen | https://www.kodawari-ramen.com/contact/ | 2 Dec |
| Blend Hamburger | https://www.blendhamburger.com/ | 2 Dec |

### Epidom · roasters and consultants · Australia (S36) (8)

| Lead | Source page | Submitted |
|---|---|---|
| Genovese Coffee | https://www.genovese.com.au/wholesale/ | 2 Dec |
| Small Batch Roasting Co. | https://www.smallbatch.com.au/wholesale | 2 Dec |
| Gridlock Coffee Roasters | https://gridlockcoffee.com.au/ | 2 Dec |
| Cottle Coffee | https://www.cottlecoffee.com.au/wholesale | 2 Dec |
| Toby's Estate | https://www.tobysestate.com.au/contact/ | 2 Dec |
| Elixir Coffee | https://www.elixircoffee.com.au/contact/ | 2 Dec |
| Bean Alliance | https://www.beanalliance.com.au/ | 2 Dec |
| Future Food | https://futurefood.com.au/ | 2 Dec |

### Epidom · accountants and roasters · France (S37) (5)

| Lead | Source page | Submitted |
|---|---|---|
| Hayot Expertise | https://hayot-expertise.fr/secteurs/expert-comptable-restauration | 2 Dec |
| AdvizExperts | https://advizexperts.fr/expert-comptable-restaurant/ | 2 Dec |
| La Caféothèque | https://lacafeotheque.com/ | 2 Dec |
| L'Alchimiste | https://www.alchimiste-cafes.com/contact/ | 2 Dec |
| Amarris | https://www.amarris.fr/contact/ | 2 Dec |

### PRIONATION · freight, 3PL, wholesale · Australia (S06/S07) (20)

| Lead | Source page | Submitted |
|---|---|---|
| Johnstons Transport | https://johnstons.com.au/ | 2 Dec |
| Slingshot Haulage | https://www.slingshothaulage.com.au/ | 2 Dec |
| CKC Haulage | https://www.ckchaulage.com.au/ | 2 Dec |
| CSG3PL | https://csg3pl.com.au/ | 2 Dec |
| Hinbro | https://www.hinbro.com.au/ | 2 Dec |
| Melba Fresh | https://www.melbafresh.com.au/ | 2 Dec |
| Complete Food Services | https://completefoodservices.com.au/ | 2 Dec |
| Foodlink Australia | https://www.foodlinkaustralia.com.au/contact | 2 Dec |
| Cahill Transport | https://cahilltransport.com.au/ | 2 Dec |
| Wettenhalls | https://wettenhalls.com.au/ | 2 Dec |
| Arrow Transport | https://arrowtransport.com.au/ | 2 Dec |
| Blenners Transport | https://www.blenners.com.au/ | 2 Dec |
| Matic Transport | https://www.matictransport.com.au/ | 2 Dec |
| Symons Clark Logistics | https://www.symonsclark.com.au/ | 2 Dec |
| eStore Logistics | https://www.estorelogistics.com.au/ | 2 Dec |
| Dawsons Haulage | https://dawsonshaulage.com.au/ | 2 Dec |
| Cameron | https://www.cameron.com.au/ | 2 Dec |
| Hawk Logistics | https://www.hawklogistics.com.au/contact | 2 Dec |
| Sadleirs | https://www.sadleirs.com.au/ | 2 Dec |
| Jet Couriers | https://www.jetcouriers.com.au/ | 2 Dec |

### PRIONATION · haulage and logistics · UK (web version of S02) (13)

| Lead | Source page | Submitted |
|---|---|---|
| Tomsetts Distribution | https://tomsetts.co.uk/ | 2 Dec |
| Bartrums | https://bartrums.com/ | 2 Dec |
| Meachers Global Logistics | https://meachersglobal.com/ | 2 Dec |
| Bullet Express | https://www.bulletexpress.co.uk/ | 2 Dec |
| Walkers Transport | https://walkers-transport.co.uk/ | 2 Dec |
| Expect Logistics | https://www.expectlogistics.com/ | 2 Dec |
| Chiltern Distribution | https://www.chilterndistribution.com/ | 2 Dec |
| Howard Tenens | https://tenens.com/ | 2 Dec |
| Freightroute | https://www.freightroute.co.uk/ | 2 Dec |
| Jack Richards & Son | https://www.jackrichards.co.uk/ | 2 Dec |
| Fagan & Whalley | https://faganwhalley.co.uk/ | 2 Dec |
| Ramage Transport | https://ramagetransport.co.uk/ | 2 Dec |
| Barnes Logistics | https://www.barneslogistics.com/ | 2 Dec |

### PRIONATION · transport · France (web version of S03) (2)

| Lead | Source page | Submitted |
|---|---|---|
| Groupe Desert | https://www.groupe-desert.com/ | 2 Dec |
| Transports Guyamier | https://www.guyamier.com/contact/ | 2 Dec |

### Epidom · roasters · Bali (S38) (1)

| Lead | Source page | Submitted |
|---|---|---|
| Kopi Bali | https://www.kopibali.com/ | 2 Dec |

### Epidom · investors (S44) (3)

| Lead | Source page | Submitted |
|---|---|---|
| Better Bite Ventures | https://www.betterbite.vc/ | 2 Dec |
| Five Seasons Ventures | https://www.fiveseasons.vc/ | 2 Dec |
| Capagro | https://capagro.fr/ | 2 Dec |
### PRIONATION · transport · France, second round (8)

| Lead | Source page | Submitted |
|---|---|---|
| Vingeanne Transports | https://www.vingeanne-transports.com/ | 2 Dec |
| Transports Clot | https://www.transportsclot.fr/ | 2 Dec |
| Groupe Mazet | https://www.mazet.com/ | 2 Dec |
| Fatton | https://www.fatton.com/ | 2 Dec |
| Rautureau | https://www.rautureau.fr/ | 2 Dec |
| Groupe Cayon | https://www.transport-cayon.fr/ | 2 Dec |
| Dupessey | https://www.dupessey.com/ | 2 Dec |
| Alainé | https://alaine.fr/ | 2 Dec |

### PRIONATION · hauliers · Ireland and UK, second round (5)

| Lead | Source page | Submitted |
|---|---|---|
| Nolan Transport | https://www.nolantransport.com/ | 2 Dec |
| Caffrey International | https://caffreyinternational.com/contact/ | 2 Dec |
| Hannon Transport | https://hannontransport.com/ | 2 Dec |
| Perennial Freight | https://www.perennialfreight.com/ | 2 Dec |
| Brian Yeardley | https://brianyeardley.com/ | 2 Dec |

### Epidom · food investors, second round (3)

| Lead | Source page | Submitted |
|---|---|---|
| Seventure Partners | https://www.seventure.fr/contact/ | 2 Dec |
| FrenchFood Capital | https://frenchfoodcapital.com/contact/ | 2 Dec |
| Unigrains | https://www.unigrains.fr/fr/contact | 2 Dec |

### Epidom · restaurant groups · South-East Asia, second round (4)

| Lead | Source page | Submitted |
|---|---|---|
| The Union Group | https://uniongroupjakarta.com/ | 2 Dec |
| Unlisted Collection | https://unlistedcollection.com/contact/ | 2 Dec |
| Jigger & Pony | https://www.jiggerandpony.com/ | 2 Dec |
| Tung Lok Group | https://www.tunglok.com/en/home | 2 Dec |

### Epidom · single cafés · Melbourne (S18) (10)

| Lead | Source page | Submitted |
|---|---|---|
| Bentwood | https://www.bentwoodfitzroy.com.au/ | 2 Dec |
| Stagger Lee's | https://staggerlees.com.au/ | 2 Dec |
| Rustica | https://rusticasourdough.com.au/ | 2 Dec |
| Marios Cafe | https://marioscafe.com.au/ | 2 Dec |
| Terror Twilight | https://www.terrortwilight.com.au/contact | 2 Dec |
| South of Johnston | https://www.southofjohnston.com.au/ | 2 Dec |
| Tin Pot Cafe | https://www.tinpot.com.au/ | 2 Dec |
| Friends of Mine | https://www.friendsofmine.com.au/ | 2 Dec |
| Three Bags Full | https://threebagsfullcafe.com.au/ | 2 Dec |
| Auction Rooms | https://www.auctionroomscafe.com.au/ | 2 Dec |

### Epidom · single cafés · Paris (S19) (7)

| Lead | Source page | Submitted |
|---|---|---|
| The Hood Paris | https://www.thehoodparis.com/ | 2 Dec |
| Ten Belles | https://www.tenbelles.com/contact | 2 Dec |
| Aujourd'hui Demain | https://aujourdhui-demain.com/ | 2 Dec |
| Hardware Société | https://www.hardwaresociete.com/ | 2 Dec |
| Le Peloton Café | https://www.lepelotoncafe.cc/ | 2 Dec |
| Immersion | https://immersionparis.fr/contact/ | 2 Dec |
| Bleu Olive | https://bleuolive.fr/ | 2 Dec |

### Epidom · single cafés · Bali (S15/S16) (11)

| Lead | Source page | Submitted |
|---|---|---|
| Crate Cafe | https://lifescrate.com/ | 2 Dec |
| Penny Lane | https://pennylanebali.com/reservations | 2 Dec |
| Brunch Club Bali | https://brunchclubbali.com/ | 2 Dec |
| Shady Shack | https://www.theshadyshackbali.com/ | 2 Dec |
| Cinta Cafe | https://cintabali.com/ | 2 Dec |
| Give Cafe | https://www.givecafe.org/ | 2 Dec |
| Corner House | https://cornerhousebali.com/ | 2 Dec |
| Sea Circus | https://seacircus-bali.com/contact/ | 2 Dec |
| Cafe Bali | https://cafebaliseminyak.com/ | 2 Dec |
| Bukit Cafe | https://bukitcafe.com/ | 2 Dec |
| Ginger Moon | https://gingermoonbali.com/ | 2 Dec |

### Epidom · single cafés · Jakarta (S17) (1)

| Lead | Source page | Submitted |
|---|---|---|
| First Crack Coffee | https://firstcrackcoffee.id/ | 2 Dec |

### Epidom · single cafés · Bali, from two dated guide pages (S15/S16) (14)

| Lead | Source page | Submitted |
|---|---|---|
| The Avocado Factory | https://thehoneycombers.com/bali/placestoeatincanggu/ | 2 Dec |
| Milk & Madu | https://thehoneycombers.com/bali/placestoeatincanggu/ | 2 Dec |
| The Goat Father | https://thehoneycombers.com/bali/placestoeatincanggu/ | 2 Dec |
| BAKED. | https://thehoneycombers.com/bali/placestoeatincanggu/ | 2 Dec |
| Rize | https://thehoneycombers.com/bali/placestoeatincanggu/ | 2 Dec |
| Little Frenchie | https://thehoneycombers.com/bali/placestoeatincanggu/ | 2 Dec |
| Gigi Susu | https://thehoneycombers.com/bali/placestoeatincanggu/ | 2 Dec |
| Touché | https://thehoneycombers.com/bali/placestoeatincanggu/ | 2 Dec |
| The Cashew Tree | https://thehoneycombers.com/bali/best-cafes-in-uluwatu/ | 2 Dec |
| Drifter Cafe | https://thehoneycombers.com/bali/best-cafes-in-uluwatu/ | 2 Dec |
| Analog | https://thehoneycombers.com/bali/best-cafes-in-uluwatu/ | 2 Dec |
| Tanah Uluwatu | https://thehoneycombers.com/bali/best-cafes-in-uluwatu/ | 2 Dec |
| Suka Espresso | https://thehoneycombers.com/bali/best-cafes-in-uluwatu/ | 2 Dec |
| Tarabelle | https://thehoneycombers.com/bali/best-cafes-in-uluwatu/ | 2 Dec |

### PRIONATION · larger hospitality groups · Australia (S14) (3)

| Lead | Source page | Submitted |
|---|---|---|
| Solotel | https://solotel.com.au/ | 2 Dec |
| Laundy Hotels | https://laundy.com.au/contact | 2 Dec |
| Black Rhino Group | https://www.blackrhinogroup.com.au/ | 2 Dec |

### Epidom · food investors, fourth round (1)

| Lead | Source page | Submitted |
|---|---|---|
| Bread and Butter Ventures | https://www.breadandbutterventures.com/ | 2 Dec |

### PRIONATION · logistics · South-East Asia (S04) (3)

| Lead | Source page | Submitted |
|---|---|---|
| Mahaka Logistics | https://mahakalogistics.com/contact/ | 2 Dec |
| Bok Seng Logistics | https://bokseng.com/ | 2 Dec |
| Infinity Logistics | https://www.infinity.com.my/ | 2 Dec |


## 1c. Submitted in the third pass (fifth scrape round): 18

Found, dry-run and submitted on 2026-12-02: 24 sent to the dry run, 18 accepted and added, 6 refused (see section 3).

### PRIONATION · transport · France, fifth round (2)

| Lead | Source page | Submitted |
|---|---|---|
| Transports Dumont | https://www.transports-dumont.fr/contactez-nous/ | 2 Dec |
| Veynat | https://www.veynat.com/fr/nous-contacter/ | 2 Dec |

### PRIONATION · logistics · South-East Asia, fifth round (S04) (3)

| Lead | Source page | Submitted |
|---|---|---|
| Kim Soon Lee | https://kimsoonlee.com/ | 2 Dec |
| Pancaran Group | https://pancaran-group.co.id/ | 2 Dec |
| Puninar Logistics | https://puninar.com/contact | 2 Dec |

### Epidom · café and restaurant groups · Singapore and Malaysia, fifth round (S10) (5)

| Lead | Source page | Submitted |
|---|---|---|
| PS.Cafe | https://www.pscafe.com/ | 2 Dec |
| Tadcaster Hospitality | https://tadcaster.com.sg/ | 2 Dec |
| 1-Group | https://www.1-group.sg/ | 2 Dec |
| VCR | https://vcr.my/contact/ | 2 Dec |
| Serai Group | https://seraigroup.com.my/ | 2 Dec |

### PRIONATION · larger hospitality groups · Australia, fifth round (S14) (2)

| Lead | Source page | Submitted |
|---|---|---|
| Feros Group | https://www.ferosgroup.com.au/ | 2 Dec |
| Momento Hospitality | https://momentohospitality.com.au/ | 2 Dec |

### Epidom · restaurant investors, fifth round (S44) (3)

| Lead | Source page | Submitted |
|---|---|---|
| Kitchen Fund | https://kitchenfund.com/ | 2 Dec |
| Savory Fund | https://savoryfund.com/ | 2 Dec |
| White Rabbit Projects | https://whiterabbitprojects.com/about | 2 Dec |

### Epidom · single cafés and a roaster, fifth round (3)

| Lead | Source page | Submitted |
|---|---|---|
| Gordi (Jakarta, café and roastery) | https://www.gordi.id/ | 2 Dec |
| KB Coffee Roasters (Paris, café) | https://kbcoffeeroasters.com/ | 2 Dec |
| The Beans on Fire (Paris, shared roastery, filed as partner) | https://thebeansonfire.com/ | 2 Dec |

Notes on these lists:
- Groupe Joulie went in without an email; the address is on their contact page, to add by hand.
- Two leads show a named person's address on their own page, not a general inbox.
- Ghanem Group is headquartered in Brisbane with venues in Melbourne. Applejack, Fink Group and The Boathouse Group are Sydney groups.
- Toby's Estate, Howard Tenens and Sadleirs are larger than the 20 to 200 staff target. Check before writing to them.
- Future Food is a hospitality consultancy, not a roaster.
- Stagger Lee's went in with a phone only: the email printed on its site has a typo in the domain.
- Single cafés: the Bali ones mix Canggu (6) with Seminyak and the Bukit (5), and a few are restaurants more than cafés (Sea Circus, Ginger Moon, Penny Lane, Corner House). Bleu Olive is in Paris 7e and Le Peloton in the 4e, not the 11e.
- The 14 Bali cafés of the fourth round come from two guide pages (The Honeycombers, updated April and September 2026), not from the cafés' own sites. They have a WhatsApp or phone number only, no email and no website link.
- Fifth round: Puninar Logistics and Pancaran Group are well above 200 staff, and PS.Cafe and 1-Group run many venues. Check size before writing. Kitchen Fund and Savory Fund are US funds; White Rabbit Projects is a UK hospitality incubator. Feros Group went in with a reservations address, the only one on its page.
- Jet Couriers went in with a phone only (the email on its page uses a .us address that looked wrong).

## 3. Scraped but refused by the gate: 20

| Lead | Why it was refused | Fix |
|---|---|---|
| Kings Transport | Only a short national number, too short for the gate | Find an email or a full number |
| NP Fulfilment | Site redirects to npfulfilment.com, link did not match | Resubmit with the .com link |
| Moran Logistics (UK) | Page answers 403 to the server | Add by hand |
| Transports Coué (FR) | Email not on the page the server saw | Find the page that shows it |
| Jourdan Transport et Solutions (FR) | Quote not found by the server | Pick another sentence |
| Anyday (Brisbane group) | Quote not found by the server | Pick another sentence |
| Bistro Régent (FR) | Quote not found by the server | Pick another sentence |
| Three Blue Ducks | Contact page is drawn by JavaScript | Add by hand |
| Three Pound Group (Perth) | No usable sentence on the page | Add by hand |
| Odd Culture Group (Sydney) | Only a single venue's email on the page | Add by hand |
| Groupe Bocuse (Lyon) | Only a reservations line on the page | Add by hand |
| Pedretti (FR) | The server could not load the site, twice | Add by hand |
| Transports Brun (FR) | Quote not found by the server | Pick another sentence |
| Mesguen (FR) | No usable sentence on the contact page | Use the home page |
| Ismaya Group (Jakarta) | Page answers 403 to the server | Add by hand |
| Made's Warung (Bali) | Contact page answers 404 to the server | Use the home page |
| Poh Tiong Choon Logistics (Singapore) | Site answered 500 to the server, twice | Add by hand |
| Hup Soon Cheong (Singapore) | Contact page only says "HSC", not the full name | Use the home page |
| Siba Surya (Indonesia) | Page answers 403 to the server | Add by hand |
| Seagrass Boutique Hospitality Group (Australia) | Page answers 403 to the server | Add by hand |

Dropped as wrong fit: Wallara Logistics (a social enterprise), Nolan's (the site is a textile company), The Point Group (not hospitality), Di Bella Coffee (part of a large franchisor), Eutopia and Founders Future (not food investors), Numbr and Extencia (no restaurant focus shown), Ausvenueco (200+ venues), Goldbell (vehicle leasing), Tiong Nam, Tasco, Kiat Ananda and Cipta Krida Bahari (1,000+ staff), Groupe Brangeon (2,000+ staff), Chasen (only a shareholder address), Transports Lecamus (heating firm), Transports Martin (crane hire), The Mulberry Group (carpentry), Melitas, Experienced Capital, Imbiba, Piper and TriSpan (no restaurant focus shown), Finns and Zouk (no head-office contact), Royal Hindia (only an agency Gmail), 1800 We Store It (self-storage).

Could not be read at all (sites block automated reads): most Melbourne and Sydney specialty roasters on Shopify (Industry Beans, Seven Seeds, Market Lane, Code Black, Padre, Axil, Dukes, Proud Mary, ONA, Single O), and the Bali roasters Expat Roasters, Revolver and Bali Beans. These need a hand search.

## 4. Plan: what to scrape next, and how many

"Have" counts leads in the dashboard. Targets are the weekly targets of the saved searches.

| Search | Who | Target | Have | Still to find | How |
|---|---|---|---|---|---|
| S06 + S07 | PRIONATION, freight / 3PL / wholesale, Australia | 20 | 39 | 0 (done, 19 over) | Stop here for now |
| S02 (web version) | PRIONATION, haulage and logistics, UK / Ireland | 15 | 18 | 0 (done) | |
| S03 (web version) | PRIONATION, transport and wholesale, France | 15 | 12 | 3 | French company sites; many hide the email behind a form, so expect phone-only leads |
| S04 (web version) | PRIONATION, logistics and distributors, Indonesia / Singapore / Malaysia | 10 | 6 | 4 | Company sites; most firms with a readable site are larger than the target |
| S12 | Epidom, restaurant groups, Australia | 10 | 11 | 0 (done) | |
| S13 | Epidom, restaurant groups, France | 10 | 10 | 0 (done) | |
| S10 (web version) | Epidom, café and restaurant groups, Bali / Jakarta / Singapore / KL | 10 | 9 | 1 | Group websites; Bali groups still at zero |
| S36 | Epidom, roasters, Australia | 5 | 11 | 0 (done) | |
| S37 | Epidom, restaurant accountants, France | 5 | 5 | 0 (done) | Three French roasters also found as extras |
| S38 | Epidom, roasteries, Bali | 5 | 1 | 4 | By hand: the sites block automated reads |
| S44 | Epidom, food investors | list of 15 | 10 | 5 | Fund websites; check each fund's stage before writing |
| S14 (web version) | PRIONATION, operations heads at 200 to 1,000 staff restaurant groups | 10 | 5 | 5 | Group websites. Very large groups (Bertrand, Le Duff, Big Mamma) show only venue or privacy addresses |
| S15 to S19 | Epidom, single cafés (Canggu, Seminyak, South Jakarta, Fitzroy, Paris 11e) | 10 each, 50 | 45 (Bali 25, Melbourne 10, Paris 8, Jakarta 2) | 10 (Jakarta 8, Paris 2); Bali is 5 over its 20 | Jakarta cafés rarely publish a contact outside Instagram, and the one Jakarta guide found is undated, so its numbers were not used. Hand search |

Not for scraping, done by hand by a person: every LinkedIn, Instagram and Facebook search (S01 to S05, S08, S09, S11, S20 to S35, S39 to S43).

What is left, in order of how reachable it is by scraping:
1. France transport (3), South-East Asian logistics (4) and café groups (1).
2. Larger restaurant groups (5).
3. Food investors (5). Alternative-protein and farming funds were left out: they do not invest in restaurant software.
4. By hand only: Jakarta cafés (8), Paris cafés (2), Bali roasteries (4). The fifth round tried 19 Jakarta café sites, 13 Paris café sites and 7 Bali roaster sites: 3 gave a usable contact.

That is 32 leads still to find. With the caps gone, new valid leads can be submitted the day they are found.

## Submit record

| Date | Submitted | Accepted | Notes |
|---|---|---|---|
| 2026-12-02 | 30 | 30 | First pass. The old daily limit of 30 was reached |
| 2026-12-02 | 137 | 137 | Second pass, after v3.22.3 removed the caps. Sent in 14 calls of up to 10. None refused, none left unprocessed |
| 2026-12-02 | 18 | 18 | Third pass: fifth scrape round (107 sites tried, plus 21 hits left from the round before). 24 dry-run, 6 refused there |
