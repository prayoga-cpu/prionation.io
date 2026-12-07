# Outreach scrape log

Last updated: 2026-12-07. Public version: company names, counts and the plan only. Emails, phone numbers and exact payloads are kept in the git-ignored `private-assets/outreach/` folder and in the Outreach dashboard.

## Summary

| Status | Count |
|---|---|
| 1. Submitted, in the dashboard | 291 |
| 2. Scraped and valid, not submitted yet | 0 |
| 3. Scraped but refused by the gate (need a fix) | 5 |

Limits: the 30-a-day and 10-a-call caps were removed in v3.22.3 (2026-12-02). The gate still reads every source page and checks the quote, the company name and the contact. Leads it has no time to check within about 45 seconds come back as not processed and are sent again.

Private files (not in git): `pending-queue.json` in `private-assets/outreach/` holds the exact payloads of leads waiting for a submit (empty now).

## 1. Submitted (in the dashboard): 291

All added on 2026-12-02 through the gate, all "Not contacted": 30 in the first pass (table below), then 137 in a second pass after the caps were removed (listed by group under "1b"), then 18 more from a fifth scrape round (under "1c") 26 from a sixth (under "1d") 17 from a seventh (under "1e") 15 earlier refusals that were fixed (under "1f") 15 audience E leads (under "1g") and 16 more (under "1h") and 17 from Bali and Jakarta (under "1i").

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

## 1d. Submitted in the fourth pass (sixth scrape round): 26

Found, dry-run and submitted on 2026-12-02: 165 sites tried, 26 leads added, none refused on the real submit.

### PRIONATION · transport · France, sixth round (3)

| Lead | Source page | Submitted |
|---|---|---|
| Cetup | https://www.cetup.com/ | 2 Dec |
| Doumen | https://www.doumen.fr/ | 2 Dec |
| Transports Rouxel | https://www.rouxel.fr/contact/ | 2 Dec |

### PRIONATION · logistics · South-East Asia, sixth round (S04) (6)

| Lead | Source page | Submitted |
|---|---|---|
| Hock Cheong | https://www.hockcheong.com.my/ | 2 Dec |
| Pacific Logistics Group | https://www.plg-logistics.com/ | 2 Dec |
| Transocean | https://transocean.com.my/ | 2 Dec |
| Sinkung Group | https://www.sinkung.my/ | 2 Dec |
| Sentral Cargo | https://sentralcargo.co.id/ | 2 Dec |
| Dakota Cargo | https://dakotacargo.co.id/ | 2 Dec |

### Epidom · café and bakery groups · Singapore and Malaysia, sixth round (S10) (5)

| Lead | Source page | Submitted |
|---|---|---|
| Baker & Cook | https://www.bakerandcook.com/contact-us | 2 Dec |
| Wild Honey | https://www.wildhoney.com.sg/ | 2 Dec |
| Merci Marcel | https://mercimarcelgroup.com/contact/ | 2 Dec |
| Tedboy Bakery | https://www.tedboy.com/ | 2 Dec |
| Plain Vanilla | https://plainvanilla.com.sg/ | 2 Dec |

### PRIONATION · larger hospitality groups · Australia, sixth round (S14) (5)

| Lead | Source page | Submitted |
|---|---|---|
| Soul Origin | https://www.soulorigin.com.au/ | 2 Dec |
| Ribs & Burgers | https://ribsandburgers.com/au/ | 2 Dec |
| JDA Collective | https://www.jdacollective.com.au/ | 2 Dec |
| Fonda Mexican | https://fondamexican.com.au/contact/ | 2 Dec |
| HQ Group | https://hqgroup.com.au/ | 2 Dec |

### Epidom · restaurant investors, sixth round (S44) (4)

| Lead | Source page | Submitted |
|---|---|---|
| KarpReilly | https://www.karpreilly.com/ | 2 Dec |
| CapitalSpring | https://www.capitalspring.com/contact | 2 Dec |
| Hargett Hunter | https://hargetthunter.com/ | 2 Dec |
| Rosser Capital Partners | https://rossercapitalpartners.com/about-us/ | 2 Dec |

### Epidom · single cafés and a roaster · Paris, sixth round (3)

| Lead | Source page | Submitted |
|---|---|---|
| 5 Pailles (café, Paris 10e) | https://www.5pailles.com/ | 2 Dec |
| Echo (café and deli, Paris 2e) | https://echo-paris.com/ | 2 Dec |
| Belleville Brûlerie (roaster, filed as partner) | https://cafesbelleville.com/ | 2 Dec |

## 1e. Submitted in the fifth pass (seventh scrape round): 17

Found and submitted on 2026-12-02. This round started from web searches for real company sites and dated directory pages instead of guessed addresses. 17 sent, 17 accepted.

### Epidom · roasteries · Bali, seventh round (S38) (5)

| Lead | Source page | Submitted |
|---|---|---|
| Blacksmith Coffee Roastery | https://blacksmithroastery.com/ | 2 Dec |
| Gangga Coffee | https://ganggacoffee.com/ | 2 Dec |
| Lawang Coffee Roasters | https://lawangroasters.com/ | 2 Dec |
| Domba Coffee | https://www.dombacoffee.com/ | 2 Dec |
| Bali Coffee Factory | https://balicoffeefactory.company.site/ | 2 Dec |

### Epidom · single cafés · Jakarta, seventh round (S17) (11)

| Lead | Source page | Submitted |
|---|---|---|
| Smoking Barrels Atelier | https://wanderlog.com/list/geoCategory/1861443/best-coffee-roasters-in-jakarta | 2 Dec |
| Lucky Cat Coffee & Kitchen | https://wanderlog.com/list/geoCategory/1861443/best-coffee-roasters-in-jakarta | 2 Dec |
| Pison Jakarta | https://wanderlog.com/list/geoCategory/1861443/best-coffee-roasters-in-jakarta | 2 Dec |
| Sophie Authentique | https://wanderlog.com/list/geoCategory/1861443/best-coffee-roasters-in-jakarta | 2 Dec |
| Kopikalyan | https://wanderlog.com/list/geoCategory/1861443/best-coffee-roasters-in-jakarta | 2 Dec |
| Koultoura Coffee | https://wanderlog.com/list/geoCategory/1861443/best-coffee-roasters-in-jakarta | 2 Dec |
| KINA | https://wanderlog.com/list/geoCategory/1861443/best-coffee-roasters-in-jakarta | 2 Dec |
| Chief Coffee | https://wanderlog.com/list/geoCategory/1861443/best-coffee-roasters-in-jakarta | 2 Dec |
| Pigeonhole Coffee | https://wanderlog.com/list/geoCategory/1861443/best-coffee-roasters-in-jakarta | 2 Dec |
| 1/15 Coffee | https://wanderlog.com/list/geoCategory/1861443/best-coffee-roasters-in-jakarta | 2 Dec |
| Magia Coffee | https://magia-coffee.menujoys.com/ | 2 Dec |

### Epidom · restaurant investors, seventh round (S44) (1)

| Lead | Source page | Submitted |
|---|---|---|
| Branded Hospitality | https://branded.nyc/ | 2 Dec |

## 1f. Earlier refusals, fixed and submitted: 15

Re-read on 2026-12-02 with another page, another sentence or a third-party page, then submitted. 15 of the 20 refused leads were accepted.

| Lead | Source page | Submitted |
|---|---|---|
| Kings Transport (PRIONATION, Australia) | https://kingstransport.com.au/ | 2 Dec |
| NPFulfilment (PRIONATION, Australia) | https://npfulfilment.com/contact/ | 2 Dec |
| Transports Coué (PRIONATION, France) | https://www.transports-coue.fr/fr/contact/ | 2 Dec |
| Transports Jourdan (PRIONATION, France) | https://www.jourdantrans.com/contact/ | 2 Dec |
| Transports Brun (PRIONATION, France) | https://www.transports-brun.fr/contact | 2 Dec |
| JH Mesguen (PRIONATION, France) | https://www.mesguen.fr/ | 2 Dec |
| Moran Logistics (PRIONATION, UK) | https://racklify.com/warehouses/moran-logistics-in-derby-england/ | 2 Dec |
| Siba Surya (PRIONATION, Indonesia) | https://lokanesia.com/pt-siba-surya-jl-terboyo-semarang/ | 2 Dec |
| Seagrass Boutique Hospitality Group (PRIONATION, larger groups, Australia) | https://westan.group/case-studies/seagrass-boutique-hospitality-group | 2 Dec |
| Anyday (Epidom, groups, Australia) | https://anyday.com.au/contact | 2 Dec |
| Three Blue Ducks (Epidom, groups, Australia) | https://www.threeblueducks.com/ | 2 Dec |
| Three Pound Group (Epidom, groups, Australia) | https://threepoundgroup.com.au/contact | 2 Dec |
| Odd Culture Group (Epidom, groups, Australia) | https://www.oddculture.group/contact-us | 2 Dec |
| Bistro Régent (Epidom, groups, France) | https://bistro-regent.fr/ | 2 Dec |
| Made's Warung (Epidom, cafés, Bali) | https://madeswarung.com/contact-new/ | 2 Dec |

Leads from this group that went in without an email or phone, to complete by hand:
- Kings Transport: its site shows only a six-digit national number, which the gate does not accept as a phone.
- JH Mesguen: the email and phone are on its contact page, but that page has no sentence naming the company, so the home page was used.
- Three Blue Ducks: the gate cannot see the contact page's content.
- Moran Logistics and Seagrass Boutique Hospitality Group: their own sites refuse the gate, so a third-party page was used (a warehouse directory, and a supplier's case study).

Other points: Siba Surya's phone comes from a local business directory, not its own site, and it is based in Semarang, not Jakarta. Bistro Régent's site shows only a named person's address, so it went in with the phone. Odd Culture Group's number is the one shared by all its venues. Ribs & Burgers, added earlier as its own lead, is a Seagrass brand: treat the two as one company.

## 1g. Audience E (influencers and partners who reach café owners): 15

Scraped and submitted on 2026-12-02. The saved searches for audience E (S39 to S42) are all Instagram and LinkedIn, which are not scraped, so this is a web version: the same kind of people and firms, found through their own websites. 36 sites tried, 16 sent to the dry run, 15 accepted, 1 was already in the dashboard under another name.

| Lead | Source page | Submitted |
|---|---|---|
| The Hospitality Coach (café coach, Australia) | https://thehospitalitycoach.net/ | 2 Dec |
| Threadbare Coffee Consulting (café coaching and courses, US) | https://threadbarecoffeeconsulting.com/ | 2 Dec |
| Canadian Barista Institute (café-opening course, Canada) | https://canadianbaristainstitute.com/ | 2 Dec |
| Coffee Culture (café-opening workshops, Ireland) | https://www.coffeeculture.ie/ | 2 Dec |
| HG Coffee School (barista school with a café start-up course, Adelaide) | https://hgcoffee.com.au/ | 2 Dec |
| Coffee Shop Startups (how-to site for new coffee shops) | https://coffeeshopstartups.com/about/ | 2 Dec |
| Keys to the Shop (podcast for café owners) | https://keystotheshop.com/2020/09/wholesale-entitlement-syndrome/ | 2 Dec |
| Perfect Daily Grind (coffee trade publication) | https://perfectdailygrind.com/ | 2 Dec |
| 360 Restaurant Marketing (agency, Australia) | https://360restaurantmarketing.agency/ | 2 Dec |
| Your SocialChef (agency, Melbourne) | https://yoursocialchef.com/ | 2 Dec |
| rankONE (agency, Melbourne) | https://www.rankone.com.au/contact-us/ | 2 Dec |
| CPM Online Marketing (agency, Sydney) | https://www.cpmonlinemarketing.com/ | 2 Dec |
| Saucisse Purée (agency, Paris) | https://saucissepuree.fr/ | 2 Dec |
| Social Society (agency, Bordeaux / Paris / Toulouse) | https://socialsociety.fr/ | 2 Dec |
| Digital Gourmet (agency, Paris) | https://digitalgourmet.fr/contact-digital-gourmet/ | 2 Dec |

Notes: Threadbare Coffee Consulting and Keys to the Shop show only a named person's address, so they went in with the website link only. Coffee Shop Startups went in with the link only because the address printed on its page has a typo in the domain. Coffee Culture went in with the link only. Follower counts were not checked: the 5k to 100k rule of S39 to S41 is about Instagram and stays a hand check.

## 1h. Audience E, second round: 16

Scraped and submitted on 2026-12-02: 44 more sites tried, 16 fit, all 16 in the dashboard (two needed a second try without a contact the gate could not find).

| Lead | Source page | Submitted |
|---|---|---|
| Coffee Ideology (café consulting and coaching, Australia) | https://coffeeideology.com.au/ | 2 Dec |
| Foodie Coaches (hospitality business coaching, Australia) | https://www.foodiecoaches.com/ | 2 Dec |
| The Coffee Commune (members' network for coffee businesses, Brisbane) | https://www.coffeecommune.com.au/contact/ | 2 Dec |
| Restaurant & Catering Australia (industry association) | https://www.rca.asn.au/ | 2 Dec |
| Texas Coffee School (coffee business classes, US) | https://texascoffeeschool.com/ | 2 Dec |
| Restaurant Rockstars (training and podcast, US) | https://www.restaurantrockstars.com/ | 2 Dec |
| Barista Magazine (trade magazine, US) | https://www.baristamagazine.com/ | 2 Dec |
| RestoConnection (online magazine for restaurateurs, France) | https://www.restoconnection.fr/ | 2 Dec |
| SideDish Media (agency, London) | https://www.sidedishmedia.co.uk/ | 2 Dec |
| Toast Marketing Studio (agency, London) | https://www.toastmarketing.studio/ | 2 Dec |
| MeMo (agency, London) | https://wearememo.com/ | 2 Dec |
| Mason Circle (agency, London) | https://www.masoncircle.com/about-us/ | 2 Dec |
| Intrinsic Marketing (agency, London) | https://www.intrinsicmarketing.uk/ | 2 Dec |
| YellowFin (agency, UK) | https://yellowfin.agency/ | 2 Dec |
| Protegie (F&B marketing consultancy, Singapore) | https://protegie.com/ | 2 Dec |
| Jraft Creative (agency, Singapore) | https://jraftcreative.com/ | 2 Dec |

Notes: five went in with the website link only. Intrinsic Marketing, Restaurant Rockstars and RestoConnection show only a named person's address. YellowFin's phone and Barista Magazine's contact page could not be read by the gate. Left out: Restaurant Systems Pro (restaurant management software, a competitor), Graphic Kitchen (general design agency), Stay Grounded (a roaster), and agencies whose only address is a named person's with no other fit signal.

## 1i. Bali and Jakarta: audience E, restaurant groups and two suppliers: 17

Scraped and submitted on 2026-12-02: 45 sites tried, 17 fit, all 17 in the dashboard.

| Lead | Source page | Submitted |
|---|---|---|
| Sreative (E, digital and social media agency, Denpasar) | https://sreative.id/ | 2 Dec |
| CreativPOPS (E, social media agency, Bali) | https://www.creativpops.com/ | 2 Dec |
| The Honeycombers Bali (E, food and lifestyle guide) | https://thehoneycombers.com/bali/contact/ | 2 Dec |
| Serviamo (E, commercial kitchen and F&B consulting, Jakarta) | https://serviamo.id/ | 2 Dec |
| Konsultan Resto Indonesia (E, restaurant consultants) | https://www.konsultanrestoindonesia.com/ | 2 Dec |
| Efba (E, business consultants with F&B clients, Jakarta) | https://efba.co.id/ | 2 Dec |
| Efkofie (E, coffee shop consulting and supply, Jakarta) | https://efkofie.id/ | 2 Dec |
| Manual Jakarta (E, city and food magazine) | https://manual.co.id/ | 2 Dec |
| NOW! Jakarta (E, city magazine) | https://www.nowjakarta.co.id/ | 2 Dec |
| The Wonderspace (B, restaurant group, Bali) | https://thewonderspace.com/brand | 2 Dec |
| Nostimo (B, three restaurants, Bali) | https://nostimobali.com/ | 2 Dec |
| Kanaya Hospitality (B, hospitality management, Bali) | https://www.kanayahospitality.com/ | 2 Dec |
| Eatwell Culinary (B, restaurant chains, Jakarta) | https://eatwell.co.id/ | 2 Dec |
| Champ Group (B, restaurant chains, Jakarta) | https://www.champ-group.com/ | 2 Dec |
| Sugarhead Bali (D, wholesale bakery and baking academy) | https://sugarheadbali.com/ | 2 Dec |
| Jaya Coffee Roasters (D, roaster with barista training, Ubud) | https://bali.com/places/jaya-coffee-roasters/ | 2 Dec |
| Billy Leonardo (E, F&B and hospitality consultant, Bali) | https://billyleonardo.com/ | 2 Dec |

Notes: Billy Leonardo went in with the website link only, after a gate fix: the gate treated every 192.0.x.x address as private, which refused all sites hosted on WordPress.com. Jaya Coffee Roasters went in through its Bali.com listing with the website link only, because its own site answers too slowly for the gate. CreativPOPS and Champ Group also went in with the website link only (the first shows a named person's address, the second only a customer complaints address). Eatwell Culinary and Champ Group are chains in many cities, larger than the 20 to 200 staff target. Left out: single restaurants (Da Maria, Mama San, Naughty Nuri's Seminyak, Bottega Italiana), hotel groups (Plataran, Tugu), a general web agency and a travel booking site. 20 of the 45 sites gave no readable contact.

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
- Sixth round: Dakota Cargo, Sentral Cargo and Transocean are larger than 200 staff. Soul Origin, Ribs & Burgers and Fonda are chains (Soul Origin is a franchise), filed under larger groups. The four investors are US restaurant private-equity firms; Rosser Capital Partners went in with a phone only because its page shows only a named person's address. Plain Vanilla has only an orders address.
- Seventh round: ten of the Jakarta cafés come from one directory page (Wanderlog, updated 23 July 2026, which marks closed places), not from the cafés' own sites. They have a phone number only, and the numbers come from public business listings, so confirm before a call. The directory describes Koultoura Coffee as being in west Jakarta although its address is in Kebayoran Baru. 1/15 Coffee and Kopikalyan have several outlets. Bali Coffee Factory is an exporter with a Gmail address; Lawang Coffee Roasters belongs to a larger group.
- Jet Couriers went in with a phone only (the email on its page uses a .us address that looked wrong).

## 3. Scraped but refused by the gate: 5

These five could not be fixed by scraping. Add them by hand if wanted.

| Lead | Why it cannot go through the gate | Contact on its own site |
|---|---|---|
| Ismaya Group (Jakarta) | Every page answers 403 to the server | a general address |
| Poh Tiong Choon Logistics (Singapore) | The site answers 500 to anything that is not a browser | a sales address |
| Pedretti (FR) | The server cannot open the site over https (three tries); http is not accepted | a general address |
| Groupe Bocuse / Maisons Bocuse (Lyon) | The group site answers 403; the other site is one restaurant with a reservations line | none for the group |
| Hup Soon Cheong (Singapore) | The site found (hsc.com.sg) never shows the full name, so it cannot be confirmed as this company | not confirmed |

Dropped as wrong fit: Wallara Logistics (a social enterprise), Nolan's (the site is a textile company), The Point Group (not hospitality), Di Bella Coffee (part of a large franchisor), Eutopia and Founders Future (not food investors), Numbr and Extencia (no restaurant focus shown), Ausvenueco (200+ venues), Goldbell (vehicle leasing), Tiong Nam, Tasco, Kiat Ananda and Cipta Krida Bahari (1,000+ staff), Groupe Brangeon (2,000+ staff), Chasen (only a shareholder address), Transports Lecamus (heating firm), Transports Martin (crane hire), The Mulberry Group (carpentry), Melitas, Experienced Capital, Imbiba, Piper and TriSpan (no restaurant focus shown), Finns and Zouk (no head-office contact), Kopi Kenangan (a national chain), Jeantet (a law firm), Extendam (hotels only), &vest (no restaurant focus), Pandu Logistics, Risk Capital Partners and Lomi (only a named person's address), Roll'd (only a listings address), Munduk Moding Plantation (a resort), Space Roastery (in Yogyakarta), Royal Hindia (only an agency Gmail), 1800 We Store It (self-storage).

Could not be read at all (sites block automated reads): most Melbourne and Sydney specialty roasters on Shopify (Industry Beans, Seven Seeds, Market Lane, Code Black, Padre, Axil, Dukes, Proud Mary, ONA, Single O), and the Bali roasters Expat Roasters, Revolver and Bali Beans. These need a hand search.

## 4. Plan: what to scrape next, and how many

"Have" counts leads in the dashboard. Targets are the weekly targets of the saved searches.

| Search | Who | Target | Have | Still to find | How |
|---|---|---|---|---|---|
| S06 + S07 | PRIONATION, freight / 3PL / wholesale, Australia | 20 | 39 | 0 (done, 19 over) | Stop here for now |
| S02 (web version) | PRIONATION, haulage and logistics, UK / Ireland | 15 | 18 | 0 (done) | |
| S03 (web version) | PRIONATION, transport and wholesale, France | 15 | 15 | 0 (done) | French company sites; many hide the email behind a form, so expect phone-only leads |
| S04 (web version) | PRIONATION, logistics and distributors, Indonesia / Singapore / Malaysia | 10 | 12 | 0 (done, 2 over) | Company sites; most firms with a readable site are larger than the target |
| S12 | Epidom, restaurant groups, Australia | 10 | 11 | 0 (done) | |
| S13 | Epidom, restaurant groups, France | 10 | 10 | 0 (done) | |
| S10 (web version) | Epidom, café and restaurant groups, Bali / Jakarta / Singapore / KL | 10 | 19 | 0 (done, 9 over) | Group websites; Bali now has 3 groups |
| S36 | Epidom, roasters, Australia | 5 | 11 | 0 (done) | |
| S37 | Epidom, restaurant accountants, France | 5 | 5 | 0 (done) | Four French roasters also found as extras |
| S38 | Epidom, roasteries, Bali | 5 | 7 | 0 (done) | Found through a web search for roaster sites with a wholesale contact |
| S44 | Epidom, food investors | list of 15 | 15 | 0 (done) | Fund websites; check each fund's stage before writing |
| S14 (web version) | PRIONATION, operations heads at 200 to 1,000 staff restaurant groups | 10 | 10 | 0 (done) | Group websites. Very large groups (Bertrand, Le Duff, Big Mamma) show only venue or privacy addresses |
| S39 to S42 (web version) | Epidom, café-business coaches, creators and hospitality marketing agencies | 14 (3 + 3 + 3 DMs, 5 agencies) | 41 (23 coaches, consultants, media and networks, 18 agencies; 4 in Bali, 6 in Jakarta) | 0 (done, 27 over) | Their own websites. The Instagram and LinkedIn searches themselves stay with a person |
| S15 to S19 | Epidom, single cafés (Canggu, Seminyak, South Jakarta, Fitzroy, Paris 11e) | 10 each, 50 | 58 (Bali 25, Melbourne 10, Paris 10, Jakarta 13) | 0 (done); Bali is 5 over its 20 | Jakarta cafés rarely publish a contact outside Instagram, and the one Jakarta guide found is undated, so its numbers were not used. Hand search |

Not for scraping, done by hand by a person: every LinkedIn, Instagram and Facebook search (S01 to S05, S08, S09, S11, S20 to S35, S39 to S43; S39 to S42 now also have a web version, above).

What is left: nothing on the scraping plan. Every web-scrapable search has reached its weekly target, and several are over it. Two new markets are proposed below, on hold.

Next steps that are not scraping:
1. The 5 refused leads left in section 3 can only be added by hand.
2. The LinkedIn, Instagram and Facebook searches stay with a person.
3. A new scrape round is only worth it when the weekly targets reset or a new search is added.

### New markets proposed, on hold

Proposed on 2026-12-07, after Monaco, Hawaii, Dubai and Miami were looked at as "luxury cities". Nothing is scraped yet, and no saved search exists for them.

When to start: not before the 291 leads already in the dashboard are being contacted (on 2026-12-07 none had been). Start once there are replies to compare by market, or once fewer than about 50 leads are left uncontacted.

| Proposal | Who | How many | How | Before starting |
| --- | --- | --- | --- | --- |
| Côte d'Azur (Nice, Cannes, Antibes, Monaco) | Epidom restaurant groups (B, like S13) and PRIONATION transport and wholesale firms (G, like S03) | No new target: the next round of S13 and S03 looks here as well as Paris | French company sites; French messages (Evan) | Monaco counts as part of France here. On its own it has too few businesses of 20 to 200 staff, and much of its hospitality belongs to one large group or to hotels |
| Dubai, one test round | Epidom restaurant groups (B) and PRIONATION owner-run trading, freight and logistics firms (G) | 25 in one round: about 15 groups and 10 firms | Company websites; English messages | Check that Epidom's till works with the card terminals used in the UAE (Foodics, a POS from the region, is common there). Add a UAE saved search to the Searches database first, so the round has a code and a target |

Looked at and left out: Hawaii (Honolulu) and Miami. Both are in the US, outside the France / Australia / South-East Asia markets; Toast and Square are already strong there, and their working hours fall mostly at night in Jakarta. "Luxury" is not used as a filter: many luxury venues sit inside hotels or very large groups, which this plan already drops.

## Submit record

| Date | Submitted | Accepted | Notes |
|---|---|---|---|
| 2026-12-02 | 30 | 30 | First pass. The old daily limit of 30 was reached |
| 2026-12-02 | 137 | 137 | Second pass, after v3.22.3 removed the caps. Sent in 14 calls of up to 10. None refused, none left unprocessed |
| 2026-12-02 | 18 | 18 | Third pass: fifth scrape round (107 sites tried, plus 21 hits left from the round before). 24 dry-run, 6 refused there |
| 2026-12-02 | 26 | 26 | Fourth pass: sixth scrape round (165 sites tried). 23 dry-run, 2 quotes fixed, then all accepted |
| 2026-12-02 | 17 | 17 | Fifth pass: seventh scrape round (Bali roasters, Jakarta cafés, one investor) |
| 2026-12-02 | 20 (earlier refusals) | 15 | Sixth pass: fixes. 5 remain refused, see section 3 |
| 2026-12-02 | 15 | 15 | Seventh pass: audience E, first leads for this audience |
| 2026-12-02 | 16 | 16 | Eighth pass: audience E, second round |
| 2026-12-02 | 17 | 17 | Ninth pass: Bali and Jakarta (10 audience E, 5 restaurant groups, 2 suppliers). Two needed a second route: a directory listing and a gate fix |
