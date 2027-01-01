# Drotter – Oma osuuteni projektissa

**Rooli:** Pääohjelmoija (Blueprints), Level Designer & UI/Audio (osittain)  
**Tiimi:** 6 hengen opiskelijaryhmä (Ryhmä 5)  
**Kurssi & Ajankohta:** Kesäpelikurssi (20 op), Kesä 2026  
**Teknologiat:** Unreal Engine 5.6, Blueprints, Adobe Photoshop, Git (Pekelab)  
**Peli ladattavissa:** [ryhma5.itch.io/drotter](https://ryhma5.itch.io/drotter)

**Drotter on Indiana Jones -henkinen 3D-seikkailu- ja mysteeripeli, jossa pelaaja ohjaa saarta tutkivaa saukkoa.** Seikkailun aikana pelaaja juttelee saaren asukkaiden kanssa, kerää tavaroita ja timantteja sekä oppii tuntemaan ympäristöään kokeilemalla – esimerkiksi maistelemalla hyviä ja huonoja hedelmiä. Matka huipentuu pimeään luolaan zombisaukkojen keskelle, missä mystisen arkun äärellä tehtävä valinta ratkaisee pelin loppuratkaisun.

![Viidakon vesiputous](images/vesiputous.jpg)

## Oma työpanokseni

### Pelilogiikka ja Ohjelmointi (Blueprints)
* **Keräyslogiikka:** Toteutin keräysjärjestelmän hedelmille ja marjoille (sekä osittain juhlaesineille) hyödyntäen *parent/child*-luokkaperiytymistä.
* **Interaktio-widget (F-näppäin):** Liitin F-näppäin-widgetin keräyslogiikkaan ja toteutin sen niin, että widgetti kääntyy ja näkyy pelaajalle jokaisesta katselusuunnasta.
* **Healthbar-järjestelmä:** Toteutin pelaajan health-logiikan (arvo rajattu 0–100) sekä healthbarin palkin väriskaalautuvuuden elämäpisteiden mukaan.
* **Visuaalinen palaute:** Yhdistin kerättävien esineiden vaikutukset ruudun efekteihin (*healing-vignette*, *damage-vignette* ja *juhlakehys*).

### Level Design & Valaistus (Viidakko)
- Kentän suunnittelu *whitebox*-vaiheesta valmiiksi viidakoksi.
- Ympäristön rakentaminen, polut ja vesiputousalue.
- Vesiputousalueen viimeistely partikkeliefekteillä ja *Point Light* -valoilla.
- Viidakon polun kasvillisuuden valaisu *Point Light* -valojen avulla sekä tunnelman luonti usvan avulla. *(Viidakon Post Process Volume -säädöt teki toinen tiimiläinen.)*

### UI
- Aluekylttien ja ilmoitusten suunnittelu Adobe Photoshopilla (puutausta, uusi alue avautuu, juhlailmoitus).
- Juhlakehyksen toteutus ja käyttöönotto pelissä.

### Äänisuunnittelu
- **Ympäristöäänet (Pixabay):** Lisäsin viidakkoon vesiputouksen äänen, eläinten ääniä sekä liekkiäänet viidakon portin soihtuihin. *(Viidakon musiikin tuotti toinen tiimiläinen.)*
- **Omat äänitykset:** Äänitin ja vein peliin raakaversioina päähahmon damage-äänen sekä äänet mentorikilpikonnan ja kylän saukkojen puhekupliin.

## Kuvia pelimaailmasta ja mekaanikoista


| Whitebox-vaihe | Valmis viidakko |
| :---: | :---: |
| ![Viidakon whitebox-vaihe](images/viidakko-whitebox.jpg) | ![Valmis viidakko](images/viidakko.jpg) |

**Keräysmekaniikka (F-widget)**  
![F-näppäin widgetti](images/kerays.jpg)

**Healthbarin väriskaalaus**  
![Healthbarin väriskaalaus](images/healthbar-varivaihtelu.jpg)

**Damage-vignette (widget)**  
![Damage-vignette widgetti](images/damage-vignette-widget.jpg)

**Damage-vignette pelissä**  
![Damage-vignette pelissä](images/damage-vignette.jpg)

**Healing-vignette (widget)**  
![Healing-vignette widgetti](images/healing-vignette-widget.jpg)

**Healing-vignette pelissä**  
![Healing-vignette pelissä](images/healing-vignette.jpg)
| Valaistus viidakon polulla | Usva viidakossa |
| :---: | :---: |
| ![Viidakon valaistus](images/viidakko-valaistus.jpg) | ![Viidakon usva](images/viidakko-usva.jpg) |

| Aluekyltin tausta | Aluekyltti pelissä |
| :---: | :---: |
| ![Aluekyltin puinen tausta](images/aluekyltti-tausta.jpg) | ![Aluekyltti pelissä](images/aluekyltti.jpg) |

| Uusi alue avautuu -ilmoitus | Juhlailmoitus |
| :---: | :---: |
| ![Uusi alue avautuu](images/uusi-alue-avautuu.jpg) | ![Juhlailmoitus](images/juhla-ilmoitus.jpg) |

**Juhlakehys (pelkästään)**  
![Juhlakehys](images/juhlakehys.jpg)

**Juhlakehys pelissä**  
![Juhlakehys pelissä](images/juhlakehys-pelissa.jpg)




