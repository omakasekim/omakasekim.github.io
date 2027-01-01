const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/3Dmol-Bpas_a41.js","assets/rolldown-runtime-CGguqr29.js"])))=>i.map(i=>d[i]);
import{i as e,n as t}from"./rolldown-runtime-CGguqr29.js";import{dt as n,ut as r}from"./Fluorite-DeCc4YXf.js";import{n as i,t as a}from"./jsx-runtime-DUXl8ljz.js";function o(e,t,n,r,i,a,o,s,c,l={}){let u=l.vsepr?[`VSEPR:${l.vsepr.molecularGeometry.toLowerCase()}`,`VSEPR:${l.vsepr.axe}`]:[];return{id:e,name:t,formula:n,course:r,display:i,polarity:a,aliases:o,tags:[...s,...u],description:c,...l}}var s,c;function l(){return(l=t((()=>{s=(e,t,n,r,i,a,o)=>({axe:e,central:t,electronGeometry:n,molecularGeometry:r,idealAngles:i,observed:a,hybridization:o}),c=[o(`hydrogen`,`Hydrogen`,`H2`,`gen-chem`,`H₂`,`nonpolar`,[`dihydrogen`,`h2`,`hydrogen gas`],[`diatomic`,`element`],`The simplest molecule: two protons held together by a single shared pair of electrons. Its 0.741 Å bond is the shortest covalent bond in chemistry.`,{dipole:0,facts:[`H–H 0.741 Å`,`Bond enthalpy ≈ 436 kJ/mol`]}),o(`nitrogen`,`Nitrogen`,`N2`,`gen-chem`,`N₂`,`nonpolar`,[`dinitrogen`,`n2`,`nitrogen gas`],[`diatomic`,`element`,`triple bond`],`A triple bond (one σ, two π) makes N₂ one of the strongest bonds known, which is why atmospheric nitrogen is so unreactive and why fixing it takes so much energy.`,{dipole:0,facts:[`N≡N 1.098 Å`,`Bond enthalpy ≈ 945 kJ/mol`,`~78% of dry air by volume`]}),o(`oxygen`,`Oxygen`,`O2`,`gen-chem`,`O₂`,`nonpolar`,[`dioxygen`,`o2`,`oxygen gas`],[`diatomic`,`element`,`paramagnetic`],`Drawn with a double bond, but molecular-orbital theory shows two unpaired electrons in π* orbitals, so liquid O₂ is attracted to a magnet. Bond order 2.`,{dipole:0,facts:[`O=O 1.207 Å`,`Triplet ground state (paramagnetic)`]}),o(`hydrogen-chloride`,`Hydrogen chloride`,`ClH`,`gen-chem`,`HCl`,`polar`,[`hcl`,`hydrochloric acid`,`muriatic acid`],[`diatomic`,`acid`,`polar bond`],`A polar diatomic gas: chlorine pulls the bonding pair toward itself, leaving a partial positive charge on hydrogen. Dissolved in water it ionises completely to give hydrochloric acid.`,{dipole:1.11,facts:[`H–Cl 1.275 Å`,`Strong acid in water`]}),o(`carbon-dioxide`,`Carbon dioxide`,`CO2`,`gen-chem`,`CO₂`,`nonpolar`,[`co2`,`carbonic anhydride`,`dry ice`],[`greenhouse gas`,`linear`,`double bond`],`Two C=O double bonds point in opposite directions, so the two bond dipoles cancel exactly and the molecule is nonpolar despite having polar bonds.`,{dipole:0,vsepr:s(`AX2`,`C`,`Linear`,`Linear`,`180°`,`O=C=O 180°`,`sp`),facts:[`C=O 1.160 Å`]}),o(`beryllium-chloride`,`Beryllium chloride (gas-phase monomer)`,`BeCl2`,`gen-chem`,`BeCl₂`,`nonpolar`,[`becl2`],[`electron deficient`,`linear`],`In the vapour at high temperature BeCl₂ exists as a linear monomer with only four valence electrons on beryllium, a classic example of an incomplete octet. The solid is a chain polymer.`,{dipole:0,vsepr:s(`AX2`,`Be`,`Linear`,`Linear`,`180°`,`Cl–Be–Cl 180°`,`sp`),facts:[`Be–Cl 1.791 Å`,`Only 4 electrons around Be`]}),o(`hydrogen-cyanide`,`Hydrogen cyanide`,`CHN`,`gen-chem`,`HCN`,`polar`,[`hcn`,`prussic acid`,`formonitrile`],[`linear`,`triple bond`,`nitrile`,`toxic`],`Carbon uses sp hybrids to form one bond to H and a triple bond to N, giving a linear molecule. The bond dipoles add rather than cancel, so HCN is strongly polar.`,{dipole:2.98,vsepr:s(`AX2`,`C`,`Linear`,`Linear`,`180°`,`H–C≡N 180°`,`sp`),facts:[`C≡N 1.153 Å`,`C–H 1.066 Å`,`Weak acid, pKa ≈ 9.2`]}),o(`boron-trifluoride`,`Boron trifluoride`,`BF3`,`gen-chem`,`BF₃`,`nonpolar`,[`bf3`,`trifluoroborane`],[`lewis acid`,`electron deficient`,`trigonal planar`],`Boron has only six valence electrons here, leaving an empty p orbital perpendicular to the plane. That vacancy makes BF₃ a strong Lewis acid that readily accepts a lone pair from ammonia or ethers.`,{dipole:0,vsepr:s(`AX3`,`B`,`Trigonal planar`,`Trigonal planar`,`120°`,`F–B–F 120°`,`sp²`),facts:[`B–F 1.307 Å`,`Incomplete octet`]}),o(`sulfur-trioxide`,`Sulfur trioxide`,`O3S`,`gen-chem`,`SO₃`,`nonpolar`,[`so3`,`sulfuric anhydride`],[`trigonal planar`,`acid anhydride`,`resonance`],`A flat, symmetric molecule with three equivalent S–O bonds. It reacts violently with water to form sulfuric acid and is the key intermediate in the contact process.`,{dipole:0,vsepr:s(`AX3`,`S`,`Trigonal planar`,`Trigonal planar`,`120°`,`O–S–O 120°`,`sp²`),facts:[`S–O 1.418 Å (all equal)`]}),o(`nitrate`,`Nitrate ion`,`NO3^-`,`gen-chem`,`NO₃⁻`,`ionic`,[`no3-`,`no3`,`nitrate anion`],[`polyatomic ion`,`resonance`,`trigonal planar`],`Three resonance structures spread one double bond over all three N–O links, so every bond has order 1⅓ and the same length. The drawn bond orders are one Lewis structure only.`,{vsepr:s(`AX3`,`N`,`Trigonal planar`,`Trigonal planar`,`120°`,`O–N–O 120° (D₃h)`,`sp²`),facts:[`N–O ≈ 1.25 Å (all equal)`,`Bond order 4/3`,`Formal charge on N is +1`]}),o(`carbonate`,`Carbonate ion`,`CO3^2-`,`gen-chem`,`CO₃²⁻`,`ionic`,[`co3 2-`,`co3`,`carbonate anion`],[`polyatomic ion`,`resonance`,`trigonal planar`],`A planar ion whose two negative charges are shared equally among three oxygens through resonance. It is the anion in limestone (CaCO₃) and the conjugate base of bicarbonate.`,{vsepr:s(`AX3`,`C`,`Trigonal planar`,`Trigonal planar`,`120°`,`O–C–O 120° (D₃h)`,`sp²`),facts:[`C–O ≈ 1.29 Å (all equal)`,`Bond order 4/3`]}),o(`formaldehyde`,`Formaldehyde (methanal)`,`CH2O`,`gen-chem`,`H₂CO`,`polar`,[`methanal`,`h2co`,`ch2o`,`formalin`],[`aldehyde`,`carbonyl`,`trigonal planar`],`The simplest aldehyde. The C=O double bond's extra electron density pushes the two C–H bonds slightly closer together than the ideal 120°.`,{dipole:2.33,vsepr:s(`AX3`,`C`,`Trigonal planar`,`Trigonal planar`,`120°`,`H–C–H 116.1°, H–C=O 121.9°`,`sp²`),facts:[`C=O 1.205 Å`,`C–H 1.101 Å`]}),o(`sulfur-dioxide`,`Sulfur dioxide`,`O2S`,`gen-chem`,`SO₂`,`polar`,[`so2`],[`bent`,`resonance`,`air pollutant`],`Sulfur has two bonding domains and one lone pair; the lone pair occupies the third corner of a trigonal plane and bends the molecule. The bent shape leaves a net dipole.`,{dipole:1.63,vsepr:s(`AX2E`,`S`,`Trigonal planar`,`Bent`,`120°`,`O–S–O 119.3°`,`sp²`),facts:[`S–O 1.431 Å (equal)`]}),o(`ozone`,`Ozone`,`O3`,`gen-chem`,`O₃`,`polar`,[`o3`,`trioxygen`],[`bent`,`resonance`,`allotrope`],`An allotrope of oxygen with a lone pair on the central atom. Resonance makes both O–O bonds identical (order 1.5), intermediate between O–O and O=O. It is polar even though every atom is oxygen: the central atom is in a different bonding environment from the end atoms (formal charge +1 versus −½ on average), and the bent shape stops that charge imbalance from cancelling.`,{dipole:.53,vsepr:s(`AX2E`,`O`,`Trigonal planar`,`Bent`,`120°`,`O–O–O 116.8° (lone pair compresses angle)`,`sp²`),facts:[`O–O 1.272 Å (both)`,`Absorbs UV-B / UV-C in the stratosphere`]}),o(`methane`,`Methane`,`CH4`,`gen-chem`,`CH₄`,`nonpolar`,[`ch4`,`natural gas`,`marsh gas`],[`alkane`,`tetrahedral`,`fuel`],`Four identical C–H bonds aim at the corners of a regular tetrahedron. The textbook example of sp³ hybridisation and of a perfectly symmetric, nonpolar molecule.`,{dipole:0,vsepr:s(`AX4`,`C`,`Tetrahedral`,`Tetrahedral`,`109.5°`,`H–C–H 109.47°`,`sp³`),facts:[`C–H 1.087 Å`,`Main component of natural gas`]}),o(`carbon-tetrachloride`,`Carbon tetrachloride`,`CCl4`,`gen-chem`,`CCl₄`,`nonpolar`,[`ccl4`,`tetrachloromethane`],[`tetrahedral`,`haloalkane`,`solvent`],`Each C–Cl bond is polar, but the four bond dipoles point to the corners of a tetrahedron and cancel. A dense, nonpolar former solvent now restricted because it damages the liver and the ozone layer.`,{dipole:0,vsepr:s(`AX4`,`C`,`Tetrahedral`,`Tetrahedral`,`109.5°`,`Cl–C–Cl 109.47°`,`sp³`),facts:[`C–Cl 1.767 Å`]}),o(`ammonium`,`Ammonium ion`,`H4N^+`,`gen-chem`,`NH₄⁺`,`ionic`,[`nh4+`,`nh4`,`ammonium cation`],[`polyatomic ion`,`tetrahedral`,`conjugate acid`],`Formed when ammonia's lone pair accepts a proton. Once protonated, all four N–H bonds are equivalent and the ion is a perfect tetrahedron, isoelectronic with methane.`,{vsepr:s(`AX4`,`N`,`Tetrahedral`,`Tetrahedral`,`109.5°`,`H–N–H 109.47°`,`sp³`),facts:[`N–H ≈ 1.03 Å`,`pKa ≈ 9.25 in water`]}),o(`sulfate`,`Sulfate ion`,`O4S^2-`,`gen-chem`,`SO₄²⁻`,`ionic`,[`so4 2-`,`so4`,`sulfate anion`],[`polyatomic ion`,`tetrahedral`,`resonance`],`A tetrahedral oxoanion with four equivalent S–O bonds; the two negative charges are delocalised over all four oxygens. Found in gypsum and Epsom salt.`,{vsepr:s(`AX4`,`S`,`Tetrahedral`,`Tetrahedral`,`109.5°`,`O–S–O 109.5°`,`sp³`),facts:[`S–O ≈ 1.48 Å (all equal)`]}),o(`ammonia`,`Ammonia`,`H3N`,`gen-chem`,`NH₃`,`polar`,[`nh3`,`azane`],[`base`,`trigonal pyramidal`,`lone pair`],`Four electron domains around nitrogen, one of which is a lone pair. The lone pair spreads out more than a bonding pair and squeezes the H–N–H angles below the tetrahedral value. That same lone pair makes ammonia a Brønsted and Lewis base.`,{dipole:1.47,vsepr:s(`AX3E`,`N`,`Tetrahedral`,`Trigonal pyramidal`,`109.5°`,`H–N–H 106.7°`,`sp³`),facts:[`N–H 1.012 Å`,`pKb ≈ 4.75`,`Haber–Bosch product`]}),o(`phosphorus-trichloride`,`Phosphorus trichloride`,`Cl3P`,`gen-chem`,`PCl₃`,`polar`,[`pcl3`,`trichlorophosphane`],[`trigonal pyramidal`,`lone pair`],`Like ammonia, an AX₃E pyramid, but the angle is even smaller. Larger central atoms with more diffuse orbitals tend to bond with less s-character, so their angles approach 90°.`,{vsepr:s(`AX3E`,`P`,`Tetrahedral`,`Trigonal pyramidal`,`109.5°`,`Cl–P–Cl 100.3°`),facts:[`P–Cl 2.043 Å`]}),o(`hydronium`,`Hydronium ion`,`H3O^+`,`gen-chem`,`H₃O⁺`,`ionic`,[`h3o+`,`oxonium`,`hydroxonium`],[`polyatomic ion`,`trigonal pyramidal`,`acid`],`The protonated water molecule, a flattened pyramid with one lone pair left on oxygen. In real solution the extra proton hops rapidly between hydrogen-bonded water molecules (the Grotthuss mechanism).`,{vsepr:s(`AX3E`,`O`,`Tetrahedral`,`Trigonal pyramidal`,`109.5°`,`H–O–H ≈ 111° (approximate; flatter than NH₃)`,`sp³`),facts:[`O–H ≈ 0.98 Å`]}),o(`water`,`Water`,`H2O`,`gen-chem`,`H₂O`,`polar`,[`h2o`,`oxidane`,`dihydrogen monoxide`],[`solvent`,`bent`,`hydrogen bonding`],`Two bonding pairs and two lone pairs around oxygen. The lone pairs compress the H–O–H angle and leave the molecule strongly polar, which underlies hydrogen bonding, high boiling point and water's power as a solvent.`,{dipole:1.85,vsepr:s(`AX2E2`,`O`,`Tetrahedral`,`Bent`,`109.5°`,`H–O–H 104.5°`,`sp³`),facts:[`O–H 0.957 Å`,`Forms up to four hydrogen bonds`]}),o(`hydrogen-sulfide`,`Hydrogen sulfide`,`H2S`,`gen-chem`,`H₂S`,`polar`,[`h2s`,`sulfane`],[`bent`,`toxic`,`rotten eggs`],`Same AX₂E₂ shape as water, but the angle is close to 90°: sulfur bonds mostly with its 3p orbitals. Weaker hydrogen bonding makes H₂S a gas at room temperature.`,{dipole:.97,vsepr:s(`AX2E2`,`S`,`Tetrahedral`,`Bent`,`109.5°`,`H–S–H 92.1°`),facts:[`S–H 1.336 Å`,`Smell of rotten eggs`]}),o(`phosphorus-pentachloride`,`Phosphorus pentachloride`,`Cl5P`,`gen-chem`,`PCl₅`,`nonpolar`,[`pcl5`],[`trigonal bipyramidal`,`expanded octet`],`Five bonding domains form a trigonal bipyramid with two distinct positions. Axial chlorines have three neighbours at 90° and sit farther from P than the equatorial ones.`,{dipole:0,vsepr:s(`AX5`,`P`,`Trigonal bipyramidal`,`Trigonal bipyramidal`,`90°, 120°, 180°`,`Cl(eq)–P–Cl(eq) 120°, Cl(ax)–P–Cl(eq) 90°`),facts:[`P–Cl(ax) 2.124 Å`,`P–Cl(eq) 2.020 Å`,`Gas phase; the solid is [PCl₄]⁺[PCl₆]⁻`]}),o(`phosphorus-pentafluoride`,`Phosphorus pentafluoride`,`F5P`,`gen-chem`,`PF₅`,`nonpolar`,[`pf5`],[`trigonal bipyramidal`,`expanded octet`,`berry pseudorotation`],`Another AX₅ trigonal bipyramid. Its axial and equatorial fluorines exchange so quickly through Berry pseudorotation that ¹⁹F NMR shows only one fluorine signal.`,{dipole:0,vsepr:s(`AX5`,`P`,`Trigonal bipyramidal`,`Trigonal bipyramidal`,`90°, 120°, 180°`,`F(eq)–P–F(eq) 120°, F(ax)–P–F(eq) 90°`),facts:[`P–F(ax) 1.577 Å`,`P–F(eq) 1.534 Å`]}),o(`sulfur-tetrafluoride`,`Sulfur tetrafluoride`,`F4S`,`gen-chem`,`SF₄`,`polar`,[`sf4`],[`seesaw`,`lone pair`,`expanded octet`],`Five domains, one of them a lone pair. The lone pair takes an equatorial site, where it has only two 90° neighbours, and leaves a seesaw shape. It pushes the remaining bonds away, so both angles shrink.`,{dipole:.63,vsepr:s(`AX4E`,`S`,`Trigonal bipyramidal`,`Seesaw`,`90°, 120°, 180°`,`F(ax)–S–F(ax) 173.1°, F(eq)–S–F(eq) 101.6°`),facts:[`S–F(ax) 1.646 Å`,`S–F(eq) 1.545 Å`]}),o(`chlorine-trifluoride`,`Chlorine trifluoride`,`ClF3`,`gen-chem`,`ClF₃`,`polar`,[`clf3`],[`t-shaped`,`interhalogen`,`lone pair`],`Two equatorial lone pairs and three fluorines give a T shape. Lone-pair repulsion bends the axial fluorines back slightly, so the F–Cl–F angle is a little under 90°. It is an extraordinarily aggressive fluorinating agent.`,{dipole:.6,vsepr:s(`AX3E2`,`Cl`,`Trigonal bipyramidal`,`T-shaped`,`90°, 180°`,`F(ax)–Cl–F(eq) 87.5°`),facts:[`Cl–F(ax) 1.698 Å`,`Cl–F(eq) 1.598 Å`]}),o(`xenon-difluoride`,`Xenon difluoride`,`F2Xe`,`gen-chem`,`XeF₂`,`nonpolar`,[`xef2`],[`linear`,`noble gas compound`,`lone pair`],`Three lone pairs fill the equatorial belt of a trigonal bipyramid, leaving the two fluorines on the axis. The result is linear and nonpolar. A stable, isolable compound of a 'noble' gas.`,{dipole:0,vsepr:s(`AX2E3`,`Xe`,`Trigonal bipyramidal`,`Linear`,`180°`,`F–Xe–F 180°`),facts:[`Xe–F 1.977 Å`]}),o(`triiodide`,`Triiodide ion`,`I3^-`,`gen-chem`,`I₃⁻`,`ionic`,[`i3-`,`i3`,`triiodide anion`],[`linear`,`polyatomic ion`,`lone pair`],`The central iodine carries three equatorial lone pairs, so the ion is linear (AX₂E₃). It forms when I₂ dissolves in iodide solution and gives the starch–iodine test its deep blue colour.`,{vsepr:s(`AX2E3`,`I`,`Trigonal bipyramidal`,`Linear`,`180°`,`I–I–I ≈ 180°`),facts:[`I–I ≈ 2.92 Å (symmetric salts)`]}),o(`sulfur-hexafluoride`,`Sulfur hexafluoride`,`F6S`,`gen-chem`,`SF₆`,`nonpolar`,[`sf6`],[`octahedral`,`expanded octet`,`dielectric gas`],`Six fluorines at the vertices of a regular octahedron, every F–S–F angle 90° or 180°. It is chemically inert and an excellent electrical insulator, but also a very potent greenhouse gas.`,{dipole:0,vsepr:s(`AX6`,`S`,`Octahedral`,`Octahedral`,`90°, 180°`,`F–S–F 90°`),facts:[`S–F 1.561 Å`]}),o(`bromine-pentafluoride`,`Bromine pentafluoride`,`BrF5`,`gen-chem`,`BrF₅`,`polar`,[`brf5`],[`square pyramidal`,`interhalogen`,`lone pair`],`Six domains with one lone pair give a square pyramid. The lone pair beneath the base pushes the four basal fluorines up toward the apex, so their angle to the apical bond falls below 90°.`,{dipole:1.51,vsepr:s(`AX5E`,`Br`,`Octahedral`,`Square pyramidal`,`90°`,`F(ap)–Br–F(basal) 84.8°`),facts:[`Br–F(apical) 1.689 Å`,`Br–F(basal) 1.774 Å`]}),o(`xenon-tetrafluoride`,`Xenon tetrafluoride`,`F4Xe`,`gen-chem`,`XeF₄`,`nonpolar`,[`xef4`],[`square planar`,`noble gas compound`,`lone pair`],`Two lone pairs sit opposite each other (180° apart, minimising repulsion), leaving four fluorines in a square plane. Made in 1962, within months of the first reported noble-gas compound.`,{dipole:0,vsepr:s(`AX4E2`,`Xe`,`Octahedral`,`Square planar`,`90°`,`F–Xe–F 90°`),facts:[`Xe–F 1.953 Å`]}),o(`iodine-heptafluoride`,`Iodine heptafluoride`,`F7I`,`gen-chem`,`IF₇`,`nonpolar`,[`if7`],[`pentagonal bipyramidal`,`interhalogen`,`expanded octet`],`One of very few molecules with seven bonding domains: five equatorial fluorines in a pentagon and two on the axis. The structure shown is the idealised D₅h geometry; the real molecule is slightly puckered and fluxional.`,{dipole:0,vsepr:s(`AX7`,`I`,`Pentagonal bipyramidal`,`Pentagonal bipyramidal`,`72°, 90°`,`F(eq)–I–F(eq) 72°, F(ax)–I–F(eq) 90°`),facts:[`I–F(ax) ≈ 1.79 Å`,`I–F(eq) ≈ 1.86 Å`]}),o(`sodium-chloride`,`Sodium chloride (lattice fragment)`,`Cl9Na9`,`gen-chem`,`NaCl`,`ionic`,[`nacl`,`table salt`,`halite`,`rock salt`],[`ionic`,`crystal lattice`,`rock salt structure`],`A 3 × 3 × 2 block of the rock-salt lattice. There are no NaCl molecules: every Na⁺ is surrounded octahedrally by six Cl⁻ and vice versa. The sticks mark nearest-neighbour contacts, not covalent bonds.`,{facts:[`Na⁺···Cl⁻ 2.82 Å`,`Cubic cell edge a = 5.64 Å`,`Coordination number 6 : 6`,`Lattice enthalpy ≈ 787 kJ/mol`]}),o(`hydrogen-peroxide`,`Hydrogen peroxide`,`H2O2`,`gen-chem`,`H₂O₂`,`polar`,[`h2o2`,`peroxide`],[`peroxide`,`oxidiser`,`non-planar`],`An O–O single bond with a hydrogen on each oxygen. The molecule is twisted like a half-open book rather than flat, so the O–H dipoles do not cancel. The weak O–O bond makes it a useful oxidiser and bleach.`,{facts:[`O–O ≈ 1.46 Å`,`Gas-phase H–O–O–H dihedral ≈ 112°`]}),o(`ethane`,`Ethane`,`C2H6`,`organic`,`C₂H₆`,`nonpolar`,[`c2h6`,`ch3ch3`],[`alkane`,`conformation`],`Two methyl groups joined by a C–C σ bond. Shown in the staggered conformation, which is about 12 kJ/mol lower in energy than the eclipsed one because of torsional strain.`,{dipole:0,facts:[`C–C 1.53 Å`,`Rotation barrier ≈ 12 kJ/mol`]}),o(`propane`,`Propane`,`C3H8`,`organic`,`C₃H₈`,`nonpolar`,[`c3h8`,`ch3ch2ch3`],[`alkane`,`fuel`],`A three-carbon alkane and a common bottled fuel (LPG). The C–C–C angle opens slightly past 109.5° to relieve crowding between the end methyl groups.`,{facts:[`C–C–C ≈ 112°`]}),o(`butane`,`Butane (anti)`,`C4H10`,`organic`,`C₄H₁₀`,`nonpolar`,[`n-butane`,`c4h10`,`anti butane`],[`alkane`,`conformation`,`newman projection`],`Shown in the anti conformation, with the two end methyls 180° apart. Rotating to gauche (60°) costs about 3.8 kJ/mol; the fully eclipsed form is the highest-energy point on the rotation profile.`,{facts:[`C1–C2–C3–C4 dihedral 180° (anti)`,`Gauche is ≈ 3.8 kJ/mol higher`]}),o(`isobutane`,`Isobutane (2-methylpropane)`,`C4H10`,`organic`,`(CH₃)₃CH`,`nonpolar`,[`2-methylpropane`,`methylpropane`],[`alkane`,`branched`,`constitutional isomer`],`A branched constitutional isomer of butane: same formula, different connectivity. Branching gives a more compact shape, less surface contact and a lower boiling point (−12 °C vs −0.5 °C).`,{facts:[`Isomer of n-butane`]}),o(`pentane`,`Pentane`,`C5H12`,`organic`,`C₅H₁₂`,`nonpolar`,[`n-pentane`,`c5h12`],[`alkane`,`solvent`],`A five-carbon straight-chain alkane, shown with its backbone in the all-anti zig-zag. A volatile, nonpolar laboratory solvent.`,{}),o(`hexane`,`Hexane`,`C6H14`,`organic`,`C₆H₁₄`,`nonpolar`,[`n-hexane`,`c6h14`],[`alkane`,`solvent`],`The standard nonpolar extraction solvent. Its extended all-anti zig-zag chain is the lowest-energy conformation.`,{}),o(`octane`,`Octane`,`C8H18`,`organic`,`C₈H₁₈`,`nonpolar`,[`n-octane`,`c8h18`],[`alkane`,`fuel`],`An eight-carbon straight-chain alkane found in petrol. Note that the 'octane rating' scale is defined by a branched isomer (2,2,4-trimethylpentane), not by n-octane.`,{}),o(`neopentane`,`Neopentane (2,2-dimethylpropane)`,`C5H12`,`organic`,`C(CH₃)₄`,`nonpolar`,[`2,2-dimethylpropane`,`dimethylpropane`],[`alkane`,`branched`,`quaternary carbon`],`A central quaternary carbon bonded to four methyl groups: a nearly spherical isomer of pentane. It packs into crystals so well that it melts far above n-pentane.`,{}),o(`cyclopropane`,`Cyclopropane`,`C3H6`,`organic`,`C₃H₆`,`nonpolar`,[`c3h6 ring`,`trimethylene`],[`cycloalkane`,`ring strain`],`The C–C–C angle is forced to 60°, far from 109.5°. The bonds are bent ('banana' bonds) and the ring carries about 115 kJ/mol of strain, which makes it unusually reactive for an alkane.`,{facts:[`C–C–C 60°`,`Ring strain ≈ 115 kJ/mol`]}),o(`cyclopentane`,`Cyclopentane`,`C5H10`,`organic`,`C₅H₁₀`,`nonpolar`,[`c5h10`],[`cycloalkane`,`envelope`],`A flat pentagon would have nearly ideal angles but fully eclipsed hydrogens. The ring puckers into an 'envelope' to relieve that torsional strain.`,{}),o(`cyclohexane-chair`,`Cyclohexane (chair)`,`C6H12`,`organic`,`C₆H₁₂`,`nonpolar`,[`cyclohexane`,`chair cyclohexane`,`c6h12`],[`cycloalkane`,`conformation`,`chair`,`axial`,`equatorial`],`The chair is essentially strain-free: every C–C–C angle is near tetrahedral and every C–H is perfectly staggered. Each carbon has one axial hydrogen (parallel to the ring axis) and one equatorial hydrogen (around the ring's equator).`,{facts:[`Ring torsions ±55°`,`No angle or torsional strain`,`Ring flip interconverts axial and equatorial`]}),o(`cyclohexane-boat`,`Cyclohexane (boat)`,`C6H12`,`organic`,`C₆H₁₂`,`nonpolar`,[`boat cyclohexane`],[`cycloalkane`,`conformation`,`boat`],`Higher in energy than the chair by about 30 kJ/mol. The two 'flagpole' hydrogens bump into each other, and two C–C bonds (the sides of the boat) are fully eclipsed, giving four eclipsed pairs of C–H bonds. The true local minimum is the slightly twisted twist-boat; this frame shows the idealised boat.`,{facts:[`≈ 30 kJ/mol above the chair`,`Flagpole H···H clash`]}),o(`ethene`,`Ethene (ethylene)`,`C2H4`,`organic`,`C₂H₄`,`nonpolar`,[`ethylene`,`c2h4`],[`alkene`,`pi bond`,`planar`,`dienophile`],`All six atoms lie in one plane, because the π bond needs the two p orbitals to stay parallel. Twisting the C=C would break the π bond, so cis/trans isomers cannot interconvert at room temperature.`,{vsepr:s(`AX3`,`C`,`Trigonal planar`,`Trigonal planar`,`120°`,`H–C–H ≈ 117°`,`sp²`),facts:[`C=C 1.33 Å`]}),o(`ethyne`,`Ethyne (acetylene)`,`C2H2`,`organic`,`C₂H₂`,`nonpolar`,[`acetylene`,`c2h2`],[`alkyne`,`linear`,`triple bond`],`A linear molecule built on sp-hybridised carbons: one σ and two π bonds between them. The high s-character makes its C–H unusually acidic for a hydrocarbon (pKa ≈ 25).`,{vsepr:s(`AX2`,`C`,`Linear`,`Linear`,`180°`,`H–C≡C 180°`,`sp`),facts:[`C≡C 1.20 Å`]}),o(`propene`,`Propene (propylene)`,`C3H6`,`organic`,`C₃H₆`,`polar`,[`propylene`],[`alkene`,`monomer`],`The simplest alkene with a substituent; the monomer of polypropylene. Its slight dipole comes from the methyl group donating electron density toward the double bond.`,{dipole:.37}),o(`cis-2-butene`,`cis-2-Butene ((Z)-but-2-ene)`,`C4H8`,`organic`,`C₄H₈`,`polar`,[`(z)-2-butene`,`z-2-butene`,`cis-but-2-ene`],[`alkene`,`stereoisomer`,`cis-trans isomerism`],`The two methyl groups sit on the same side of the C=C double bond. Their crowding makes the cis isomer a few kJ/mol less stable than trans, and the bond dipoles add to give a small net dipole.`,{facts:[`Diastereomer of trans-2-butene`,`bp ≈ 4 °C`]}),o(`trans-2-butene`,`trans-2-Butene ((E)-but-2-ene)`,`C4H8`,`organic`,`C₄H₈`,`nonpolar`,[`(e)-2-butene`,`e-2-butene`,`trans-but-2-ene`],[`alkene`,`stereoisomer`,`cis-trans isomerism`],`The methyl groups are on opposite sides of the double bond. The molecule has a centre of symmetry, so its dipole is zero.`,{dipole:0,facts:[`Diastereomer of cis-2-butene`,`bp ≈ 1 °C`]}),o(`benzene`,`Benzene`,`C6H6`,`organic`,`C₆H₆`,`nonpolar`,[`c6h6`],[`aromatic`,`resonance`,`planar`],`A flat hexagon of sp² carbons with six π electrons delocalised around the ring (4n + 2 with n = 1). All six C–C bonds are the same length, between a single and a double bond. The Kekulé structure drawn is only one resonance form.`,{dipole:0,facts:[`C–C 1.39 Å (all equal)`,`Aromatic stabilisation ≈ 150 kJ/mol`]}),o(`toluene`,`Toluene (methylbenzene)`,`C7H8`,`organic`,`C₆H₅CH₃`,`polar`,[`methylbenzene`],[`aromatic`,`solvent`],`Benzene carrying a methyl group, which donates electron density and directs electrophilic substitution to the ortho and para positions.`,{dipole:.37}),o(`phenol`,`Phenol`,`C6H6O`,`organic`,`C₆H₅OH`,`polar`,[`hydroxybenzene`,`carbolic acid`],[`aromatic`,`alcohol`,`phenol`,`acid`],`An OH group bonded directly to a benzene ring. Resonance delocalises the negative charge of the phenoxide ion into the ring, so phenol (pKa ≈ 10) is about a million times more acidic than a typical alcohol.`,{dipole:1.22,facts:[`pKa ≈ 10.0`]}),o(`aniline`,`Aniline (aminobenzene)`,`C6H7N`,`organic`,`C₆H₅NH₂`,`polar`,[`aminobenzene`,`phenylamine`,`benzenamine`],[`aromatic`,`amine`],`The nitrogen lone pair is partly delocalised into the ring, so aniline is a much weaker base than ammonia and its NH₂ group is only slightly pyramidal.`,{facts:[`pKa of conjugate acid ≈ 4.6`]}),o(`benzoic-acid`,`Benzoic acid`,`C7H6O2`,`organic`,`C₆H₅COOH`,`polar`,[`benzenecarboxylic acid`],[`aromatic`,`carboxylic acid`],`The simplest aromatic carboxylic acid. The COOH group lies in the plane of the ring, conjugated with it.`,{facts:[`pKa ≈ 4.2`]}),o(`pyridine`,`Pyridine`,`C5H5N`,`organic`,`C₅H₅N`,`polar`,[`azine`,`azabenzene`],[`aromatic`,`heterocycle`,`base`],`Benzene with one CH replaced by N. Nitrogen's lone pair lies in the ring plane, not in the π system, so pyridine stays aromatic and the lone pair is free to act as a base.`,{dipole:2.2,facts:[`pKa of pyridinium ≈ 5.2`]}),o(`naphthalene`,`Naphthalene`,`C10H8`,`organic`,`C₁₀H₈`,`nonpolar`,[`mothballs`],[`aromatic`,`polycyclic`,`fused rings`],`Two benzene rings sharing an edge, with 10 delocalised π electrons. The simplest polycyclic aromatic hydrocarbon, once the main ingredient of mothballs.`,{dipole:0}),o(`styrene`,`Styrene (vinylbenzene)`,`C8H8`,`organic`,`C₆H₅CH=CH₂`,`nonpolar`,[`vinylbenzene`,`phenylethene`,`ethenylbenzene`],[`aromatic`,`alkene`,`monomer`],`A vinyl group conjugated with a benzene ring; radical polymerisation of styrene gives polystyrene.`,{}),o(`methanol`,`Methanol`,`CH4O`,`organic`,`CH₃OH`,`polar`,[`methyl alcohol`,`ch3oh`,`wood alcohol`],[`alcohol`,`solvent`,`hydrogen bonding`],`The simplest alcohol. Oxygen is sp³ with two lone pairs, giving a bent C–O–H unit that both donates and accepts hydrogen bonds. Toxic: the body oxidises it to formaldehyde and formic acid.`,{dipole:1.7,vsepr:s(`AX2E2`,`O`,`Tetrahedral`,`Bent`,`109.5°`,`C–O–H ≈ 108°`,`sp³`)}),o(`ethanol`,`Ethanol`,`C2H6O`,`organic`,`CH₃CH₂OH`,`polar`,[`ethyl alcohol`,`alcohol`,`c2h5oh`,`ch3ch2oh`,`etoh`,`grain alcohol`],[`alcohol`,`solvent`,`hydrogen bonding`],`A two-carbon primary alcohol. The polar OH group gives hydrogen bonding and full miscibility with water, while the ethyl group dissolves many organic compounds.`,{dipole:1.69,vsepr:s(`AX2E2`,`O`,`Tetrahedral`,`Bent`,`109.5°`,`C–O–H ≈ 108°`,`sp³`),facts:[`bp 78 °C`,`Primary (1°) alcohol`]}),o(`isopropanol`,`Isopropanol (propan-2-ol)`,`C3H8O`,`organic`,`(CH₃)₂CHOH`,`polar`,[`propan-2-ol`,`2-propanol`,`isopropyl alcohol`,`rubbing alcohol`],[`alcohol`,`secondary alcohol`,`solvent`],`A secondary alcohol: the OH carbon carries two other carbons. Oxidation stops at the ketone (acetone).`,{}),o(`tert-butanol`,`tert-Butanol (2-methylpropan-2-ol)`,`C4H10O`,`organic`,`(CH₃)₃COH`,`polar`,[`2-methylpropan-2-ol`,`t-butanol`,`tert-butyl alcohol`],[`alcohol`,`tertiary alcohol`],`A tertiary alcohol with no H on the carbinol carbon, so it resists ordinary oxidation. In acid it readily forms the stable tert-butyl carbocation.`,{}),o(`ethylene-glycol`,`Ethylene glycol (ethane-1,2-diol)`,`C2H6O2`,`organic`,`HOCH₂CH₂OH`,`polar`,[`ethane-1,2-diol`,`glycol`,`antifreeze`],[`alcohol`,`diol`],`A diol whose two OH groups make it extremely hydrogen-bonded and water-miscible. Used as antifreeze and as a monomer for PET plastic.`,{}),o(`glycerol`,`Glycerol (propane-1,2,3-triol)`,`C3H8O3`,`organic`,`C₃H₅(OH)₃`,`polar`,[`glycerin`,`glycerine`,`propane-1,2,3-triol`],[`alcohol`,`triol`,`lipid backbone`],`A three-carbon triol that forms the backbone of triglycerides (fats) and phospholipids. Viscous and sweet-tasting, because of extensive hydrogen bonding.`,{}),o(`dimethyl-ether`,`Dimethyl ether (methoxymethane)`,`C2H6O`,`organic`,`CH₃OCH₃`,`polar`,[`methoxymethane`,`dme`],[`ether`,`constitutional isomer`],`A constitutional isomer of ethanol with the same formula, C₂H₆O. With no O–H it cannot hydrogen-bond to itself, so it boils at −24 °C, compared with 78 °C for ethanol.`,{dipole:1.3,vsepr:s(`AX2E2`,`O`,`Tetrahedral`,`Bent`,`109.5°`,`C–O–C ≈ 111.7°`,`sp³`)}),o(`diethyl-ether`,`Diethyl ether (ethoxyethane)`,`C4H10O`,`organic`,`(C₂H₅)₂O`,`polar`,[`ether`,`ethoxyethane`,`et2o`],[`ether`,`solvent`,`anaesthetic`],`The classic 'ether': a volatile, highly flammable solvent and historic anaesthetic. The bent C–O–C unit gives a modest dipole, but there is no O–H to hydrogen-bond with itself.`,{dipole:1.15,vsepr:s(`AX2E2`,`O`,`Tetrahedral`,`Bent`,`109.5°`,`C–O–C ≈ 112°`,`sp³`),facts:[`bp 34.6 °C`]}),o(`tetrahydrofuran`,`Tetrahydrofuran (THF)`,`C4H8O`,`organic`,`C₄H₈O`,`polar`,[`thf`,`oxolane`],[`ether`,`cyclic ether`,`solvent`],`A five-membered cyclic ether. Its exposed oxygen lone pairs make it an excellent solvent for Grignard reagents and other organometallics.`,{}),o(`acetaldehyde`,`Acetaldehyde (ethanal)`,`C2H4O`,`organic`,`CH₃CHO`,`polar`,[`ethanal`],[`aldehyde`,`carbonyl`],`A two-carbon aldehyde, formed in the liver as the first oxidation product of ethanol. The planar carbonyl carbon is electrophilic.`,{dipole:2.75}),o(`benzaldehyde`,`Benzaldehyde`,`C7H6O`,`organic`,`C₆H₅CHO`,`polar`,[`phenylmethanal`],[`aldehyde`,`aromatic`,`carbonyl`],`An aromatic aldehyde with the smell of bitter almonds. The carbonyl is conjugated with the ring, so the whole molecule is planar.`,{}),o(`acetone`,`Acetone (propanone)`,`C3H6O`,`organic`,`(CH₃)₂CO`,`polar`,[`propanone`,`dimethyl ketone`,`2-propanone`],[`ketone`,`carbonyl`,`solvent`],`The simplest ketone and a common polar aprotic solvent. The carbonyl carbon is sp² and trigonal planar; its large dipole lets it dissolve both polar and many nonpolar compounds.`,{dipole:2.88,vsepr:s(`AX3`,`C`,`Trigonal planar`,`Trigonal planar`,`120°`,`C–C–C ≈ 117°, C–C=O ≈ 121.5°`,`sp²`)}),o(`cyclohexanone`,`Cyclohexanone`,`C6H10O`,`organic`,`C₆H₁₀O`,`polar`,[`cyclohexanone`],[`ketone`,`cyclic`,`carbonyl`],`A six-membered cyclic ketone in a chair-like conformation; an industrial precursor to nylon.`,{}),o(`formic-acid`,`Formic acid (methanoic acid)`,`CH2O2`,`organic`,`HCOOH`,`polar`,[`methanoic acid`,`hcooh`],[`carboxylic acid`],`The simplest carboxylic acid, the irritant in ant stings. It is noticeably stronger (pKa ≈ 3.75) than acetic acid.`,{facts:[`pKa ≈ 3.75`]}),o(`acetic-acid`,`Acetic acid (ethanoic acid)`,`C2H4O2`,`organic`,`CH₃COOH`,`polar`,[`ethanoic acid`,`ch3cooh`,`vinegar`,`acoh`,`hoac`],[`carboxylic acid`,`weak acid`,`carbonyl`],`The acid in vinegar. Losing the O–H proton gives acetate, in which the negative charge is shared equally by the two oxygens through resonance; that is why it is a much stronger acid than ethanol.`,{vsepr:s(`AX3`,`C`,`Trigonal planar`,`Trigonal planar`,`120°`,`O=C–O ≈ 122°`,`sp²`),facts:[`pKa ≈ 4.76`,`Forms hydrogen-bonded dimers`]}),o(`ethyl-acetate`,`Ethyl acetate (ethyl ethanoate)`,`C4H8O2`,`organic`,`CH₃COOC₂H₅`,`polar`,[`ethyl ethanoate`,`etoac`],[`ester`,`solvent`],`An ester formed from acetic acid and ethanol, with a fruity smell. Widely used as a chromatography solvent and in nail-polish remover.`,{dipole:1.78}),o(`acetyl-chloride`,`Acetyl chloride (ethanoyl chloride)`,`C2H3ClO`,`organic`,`CH₃COCl`,`polar`,[`ethanoyl chloride`],[`acid chloride`,`acyl halide`],`The most reactive common carboxylic-acid derivative. Chloride is an excellent leaving group, so the acyl carbon is rapidly attacked by water, alcohols and amines.`,{}),o(`acetic-anhydride`,`Acetic anhydride`,`C4H6O3`,`organic`,`(CH₃CO)₂O`,`polar`,[`ethanoic anhydride`,`ac2o`],[`anhydride`,`acylating agent`],`Two acetyl groups bridged by an oxygen. A strong acetylating agent, used for example to convert salicylic acid into aspirin.`,{}),o(`acetamide`,`Acetamide (ethanamide)`,`C2H5NO`,`organic`,`CH₃CONH₂`,`polar`,[`ethanamide`],[`amide`],`The simplest amide derived from acetic acid. The nitrogen lone pair delocalises into the carbonyl, so the C–N bond has partial double-bond character and the amide group is planar.`,{}),o(`methylamine`,`Methylamine`,`CH5N`,`organic`,`CH₃NH₂`,`polar`,[`methanamine`,`aminomethane`],[`amine`,`primary amine`,`base`],`The simplest primary amine. Like ammonia it is pyramidal at nitrogen and basic; the methyl group donates electron density and makes it a little stronger as a base.`,{dipole:1.31,vsepr:s(`AX3E`,`N`,`Tetrahedral`,`Trigonal pyramidal`,`109.5°`,`angles ≈ 106–112°`,`sp³`)}),o(`trimethylamine`,`Trimethylamine`,`C3H9N`,`organic`,`(CH₃)₃N`,`polar`,[`n,n-dimethylmethanamine`,`tma`],[`amine`,`tertiary amine`],`A tertiary amine with the characteristic smell of rotting fish. Nitrogen is pyramidal with one lone pair.`,{}),o(`acetonitrile`,`Acetonitrile`,`C2H3N`,`organic`,`CH₃CN`,`polar`,[`ethanenitrile`,`methyl cyanide`,`mecn`],[`nitrile`,`solvent`,`linear`],`A nitrile with a linear C–C≡N unit and a very large dipole. A popular polar aprotic solvent for HPLC and SN2 reactions.`,{dipole:3.92,vsepr:s(`AX2`,`C`,`Linear`,`Linear`,`180°`,`C–C≡N 180°`,`sp`)}),o(`nitromethane`,`Nitromethane`,`CH3NO2`,`organic`,`CH₃NO₂`,`polar`,[`nitro methane`],[`nitro compound`,`resonance`],`The simplest nitro compound. The two N–O bonds are equivalent by resonance, with a formal positive charge on N and a shared negative charge on the oxygens.`,{dipole:3.46}),o(`chloromethane`,`Chloromethane (methyl chloride)`,`CH3Cl`,`organic`,`CH₃Cl`,`polar`,[`methyl chloride`],[`haloalkane`,`sn2 substrate`],`A tetrahedral haloalkane whose polar C–Cl bond leaves an electrophilic carbon, an ideal SN2 substrate with no steric hindrance.`,{dipole:1.89}),o(`dichloromethane`,`Dichloromethane (DCM)`,`CH2Cl2`,`organic`,`CH₂Cl₂`,`polar`,[`methylene chloride`,`dcm`],[`haloalkane`,`solvent`],`A dense, volatile solvent. The two C–Cl dipoles are at about 112° to each other, so they add to a net dipole.`,{dipole:1.6}),o(`chloroform`,`Chloroform (trichloromethane)`,`CHCl3`,`organic`,`CHCl₃`,`polar`,[`trichloromethane`],[`haloalkane`,`solvent`],`Three C–Cl dipoles only partly cancel, leaving a modest net dipole. Its deuterated form, CDCl₃, is the most common NMR solvent.`,{dipole:1.04}),o(`tert-butyl-bromide`,`tert-Butyl bromide (2-bromo-2-methylpropane)`,`C4H9Br`,`organic`,`(CH₃)₃CBr`,`polar`,[`2-bromo-2-methylpropane`,`t-butyl bromide`],[`haloalkane`,`tertiary`,`sn1 substrate`],`A tertiary alkyl halide. Its crowded carbon blocks backside attack (no SN2), but it ionises easily to a stable tertiary carbocation, the classic SN1/E1 substrate.`,{}),o(`bromoethane`,`Bromoethane (ethyl bromide)`,`C2H5Br`,`organic`,`CH₃CH₂Br`,`polar`,[`ethyl bromide`],[`haloalkane`,`primary`,`sn2 substrate`],`A primary alkyl halide that reacts cleanly by SN2. Bromide is a good leaving group and the carbon is unhindered.`,{}),o(`ethanethiol`,`Ethanethiol`,`C2H6S`,`organic`,`CH₃CH₂SH`,`polar`,[`ethyl mercaptan`],[`thiol`],`The sulfur analogue of ethanol. It is added in trace amounts to odourless natural gas so leaks can be smelled.`,{}),o(`dimethyl-sulfoxide`,`Dimethyl sulfoxide (DMSO)`,`C2H6OS`,`organic`,`(CH₃)₂SO`,`polar`,[`dmso`,`methylsulfinylmethane`],[`sulfoxide`,`solvent`,`polar aprotic`],`A strongly polar aprotic solvent. Sulfur is pyramidal with a lone pair, so DMSO has a trigonal pyramidal centre.`,{dipole:3.96,vsepr:s(`AX3E`,`S`,`Tetrahedral`,`Trigonal pyramidal`,`109.5°`,`C–S–C ≈ 97°, C–S=O ≈ 107°`)}),o(`l-alanine`,`L-Alanine ((S)-alanine)`,`C3H7NO2`,`biochem`,`CH₃CH(NH₂)COOH`,`polar`,[`alanine`,`(s)-alanine`,`s-alanine`,`ala`,`l-ala`],[`amino acid`,`chiral`,`enantiomer`,`S`],`The proteinogenic enantiomer of alanine, with an (S) stereocentre. It is the mirror image of D-alanine and cannot be superimposed on it. Shown in the neutral form; in water near pH 7 it exists as the zwitterion ⁺H₃N–CH(CH₃)–COO⁻.`,{facts:[`Stereocentre: Cα (S)`,`pI ≈ 6.0`]}),o(`d-alanine`,`D-Alanine ((R)-alanine)`,`C3H7NO2`,`biochem`,`CH₃CH(NH₂)COOH`,`polar`,[`(r)-alanine`,`r-alanine`,`d-ala`],[`amino acid`,`chiral`,`enantiomer`,`R`],`The (R) mirror image of L-alanine. Enantiomers share every physical property except the sign of optical rotation and how they interact with other chiral things. D-alanine appears in bacterial cell walls.`,{facts:[`Stereocentre: Cα (R)`]}),o(`r-2-butanol`,`(R)-Butan-2-ol`,`C4H10O`,`organic`,`CH₃CH(OH)CH₂CH₃`,`polar`,[`(r)-2-butanol`,`(r)-butan-2-ol`,`r-butan-2-ol`],[`alcohol`,`chiral`,`enantiomer`,`R`],`C2 carries four different groups (OH, ethyl, methyl, H). Ranked by CIP priority OH > C₂H₅ > CH₃ > H, they run clockwise when H points away, so this is (R).`,{facts:[`Specific rotation ≈ −13.5°`]}),o(`s-2-butanol`,`(S)-Butan-2-ol`,`C4H10O`,`organic`,`CH₃CH(OH)CH₂CH₃`,`polar`,[`(s)-2-butanol`,`(s)-butan-2-ol`,`s-butan-2-ol`,`2-butanol`,`sec-butanol`],[`alcohol`,`chiral`,`enantiomer`,`S`],`The non-superimposable mirror image of (R)-butan-2-ol. Same boiling point and density, but it rotates plane-polarised light by the same amount in the opposite direction.`,{facts:[`Specific rotation ≈ +13.5°`]}),o(`1-3-butadiene`,`1,3-Butadiene (s-cis)`,`C4H6`,`organic`,`CH₂=CH–CH=CH₂`,`nonpolar`,[`butadiene`,`buta-1,3-diene`,`1,3-butadiene`,`diene`],[`diene`,`conjugated`,`diels-alder`],`A conjugated diene. Shown in the s-cis conformation (both double bonds on the same side of the central single bond), the shape it must adopt to act as the diene in a Diels–Alder reaction. In the gas phase the s-trans conformer is more stable.`,{facts:[`C=C ≈ 1.34 Å, central C–C ≈ 1.47 Å`,`Diels–Alder diene (4π component)`]}),o(`maleic-anhydride`,`Maleic anhydride`,`C4H2O3`,`organic`,`C₄H₂O₃`,`polar`,[`furan-2,5-dione`,`cis-butenedioic anhydride`],[`dienophile`,`anhydride`,`diels-alder`],`A highly reactive dienophile. Two electron-withdrawing carbonyls make its C=C electron-poor and lower its LUMO, which speeds up the Diels–Alder reaction with electron-rich dienes.`,{facts:[`Diels–Alder dienophile (2π component)`]}),o(`tetrahydrophthalic-anhydride`,`cis-1,2,3,6-Tetrahydrophthalic anhydride`,`C8H8O3`,`organic`,`C₈H₈O₃`,`polar`,[`diels-alder adduct`,`butadiene maleic anhydride adduct`,`cis-4-cyclohexene-1,2-dicarboxylic anhydride`],[`diels-alder`,`cycloadduct`,`anhydride`],`The Diels–Alder adduct of butadiene and maleic anhydride. Two new σ bonds form in one concerted step and a cyclohexene ring results. The reaction is stereospecific: the cis anhydride ring stays cis in the product.`,{facts:[`[4+2] cycloaddition product`,`Two new C–C σ bonds, one new C=C`]}),o(`cyclohexene`,`Cyclohexene`,`C6H10`,`organic`,`C₆H₁₀`,`nonpolar`,[`cyclohex-1-ene`],[`cycloalkene`,`diels-alder`],`The parent ring formed by any Diels–Alder reaction of a diene with an alkene. The ring adopts a half-chair because the four atoms around the C=C must be coplanar.`,{facts:[`Half-chair conformation`]}),o(`aspirin`,`Aspirin (acetylsalicylic acid)`,`C9H8O4`,`organic`,`C₉H₈O₄`,`polar`,[`acetylsalicylic acid`,`asa`],[`drug`,`ester`,`carboxylic acid`,`aromatic`],`A benzene ring carrying a carboxylic acid and an ester (acetate) ortho to each other. It works by transferring its acetyl group onto the cyclooxygenase enzyme, irreversibly blocking it.`,{}),o(`caffeine`,`Caffeine`,`C8H10N4O2`,`organic`,`C₈H₁₀N₄O₂`,`polar`,[`1,3,7-trimethylxanthine`,`trimethylxanthine`],[`alkaloid`,`purine`,`drug`],`A methylated purine, structurally related to adenine and guanine. It blocks adenosine receptors in the brain, which is why it keeps you awake.`,{}),o(`urea`,`Urea`,`CH4N2O`,`organic`,`(NH₂)₂CO`,`polar`,[`carbamide`],[`amide`,`historical`],`Wöhler's 1828 synthesis of urea from ammonium cyanate helped dismantle the idea that organic compounds need a 'vital force'. Mammals excrete excess nitrogen in this form.`,{}),o(`ibuprofen`,`(S)-Ibuprofen`,`C13H18O2`,`organic`,`C₁₃H₁₈O₂`,`polar`,[`ibuprofen`,`dexibuprofen`,`advil`],[`drug`,`chiral`,`carboxylic acid`,`aromatic`],`A non-steroidal anti-inflammatory drug, sold as the racemate. The (S) enantiomer shown here is the pharmacologically active one, and the body converts much of the (R) form into (S).`,{}),o(`glucose`,`β-D-Glucose (β-D-glucopyranose)`,`C6H12O6`,`biochem`,`C₆H₁₂O₆`,`polar`,[`glucose`,`d-glucose`,`beta-d-glucose`,`dextrose`,`blood sugar`,`glucopyranose`],[`carbohydrate`,`monosaccharide`,`chair`,`hexose`],`The six-membered ring form of glucose in the ⁴C₁ chair. In the β anomer every OH group and the CH₂OH group is equatorial, which may help explain why glucose is the most abundant monosaccharide.`,{facts:[`All substituents equatorial`,`Stereocentres C1–C5: R, R, S, S, R`,`Equilibrium in water ≈ 64% β, 36% α`]}),o(`ribose`,`β-D-Ribose (β-D-ribofuranose)`,`C5H10O5`,`biochem`,`C₅H₁₀O₅`,`polar`,[`d-ribose`,`ribofuranose`],[`carbohydrate`,`pentose`,`nucleotide sugar`],`The five-carbon sugar of RNA, ATP and NADH, shown as the five-membered furanose ring. DNA uses 2-deoxyribose, which lacks the OH at C2.`,{}),o(`glycine`,`Glycine`,`C2H5NO2`,`biochem`,`H₂NCH₂COOH`,`polar`,[`gly`,`aminoacetic acid`],[`amino acid`,`achiral`],`The smallest amino acid and the only achiral one: its side chain is just a hydrogen. That small side chain lets protein backbones make tight turns. Shown in the neutral form; in water it exists as a zwitterion.`,{facts:[`Only achiral proteinogenic amino acid`,`pI ≈ 5.97`]}),o(`l-serine`,`L-Serine`,`C3H7NO3`,`biochem`,`HOCH₂CH(NH₂)COOH`,`polar`,[`serine`,`ser`],[`amino acid`,`chiral`,`polar side chain`],`An amino acid with a CH₂OH side chain. That hydroxyl is the nucleophile in serine proteases and a common phosphorylation site in cell signalling.`,{facts:[`Cα is (S)`]}),o(`l-cysteine`,`L-Cysteine`,`C3H7NO2S`,`biochem`,`HSCH₂CH(NH₂)COOH`,`polar`,[`cysteine`,`cys`],[`amino acid`,`chiral`,`thiol`],`Cysteine's thiol side chain can oxidise to form disulfide bridges that crosslink proteins. Unusually, L-cysteine is (R), because sulfur raises the CIP priority of the side chain above COOH.`,{facts:[`Cα is (R) despite being L`]}),o(`l-phenylalanine`,`L-Phenylalanine`,`C9H11NO2`,`biochem`,`C₆H₅CH₂CH(NH₂)COOH`,`polar`,[`phenylalanine`,`phe`],[`amino acid`,`chiral`,`aromatic`,`hydrophobic`],`An amino acid with a hydrophobic benzyl side chain that tends to be buried inside folded proteins. People with phenylketonuria (PKU) cannot metabolise it properly.`,{facts:[`Cα is (S)`]}),o(`adenine`,`Adenine`,`C5H5N5`,`biochem`,`C₅H₅N₅`,`polar`,[`6-aminopurine`],[`nucleobase`,`purine`,`aromatic`],`A purine base (fused six- and five-membered rings). In DNA it pairs with thymine through two hydrogen bonds; it is also the base in ATP, NAD⁺ and coenzyme A.`,{facts:[`Pairs with T (DNA) or U (RNA)`,`9H tautomer shown`]}),o(`guanine`,`Guanine`,`C5H5N5O`,`biochem`,`C₅H₅N₅O`,`polar`,[`2-amino-6-oxopurine`],[`nucleobase`,`purine`],`A purine base that pairs with cytosine through three hydrogen bonds, which is why GC-rich DNA is harder to melt apart.`,{facts:[`Pairs with C (three H-bonds)`]}),o(`cytosine`,`Cytosine`,`C4H5N3O`,`biochem`,`C₄H₅N₃O`,`polar`,[],[`nucleobase`,`pyrimidine`],`A pyrimidine base found in both DNA and RNA; it pairs with guanine. Methylation of cytosine is a major epigenetic mark.`,{}),o(`thymine`,`Thymine`,`C5H6N2O2`,`biochem`,`C₅H₆N₂O₂`,`polar`,[`5-methyluracil`],[`nucleobase`,`pyrimidine`],`The DNA pyrimidine that pairs with adenine. It is uracil with a methyl group at C5, a difference that helps DNA repair enzymes spot deaminated cytosine.`,{}),o(`uracil`,`Uracil`,`C4H4N2O2`,`biochem`,`C₄H₄N₂O₂`,`polar`,[],[`nucleobase`,`pyrimidine`],`The RNA counterpart of thymine; it pairs with adenine. Shown as the diketo tautomer that dominates under physiological conditions.`,{}),o(`atp`,`Adenosine triphosphate (ATP)`,`C10H16N5O13P3`,`biochem`,`C₁₀H₁₆N₅O₁₃P₃`,`polar`,[`adenosine triphosphate`,`adenosine 5'-triphosphate`],[`nucleotide`,`energy carrier`,`phosphoanhydride`],`Adenine + ribose + a chain of three phosphates. Hydrolysis of the terminal phosphoanhydride bond releases about 30.5 kJ/mol under standard biochemical conditions. Shown fully protonated; in cells it is mostly ATP⁴⁻ bound to Mg²⁺.`,{facts:[`ΔG°′ (ATP → ADP + Pᵢ) ≈ −30.5 kJ/mol`,`Two phosphoanhydride bonds`]}),o(`glycylglycine`,`Glycylglycine (Gly-Gly)`,`C4H8N2O3`,`biochem`,`Gly-Gly`,`polar`,[`gly-gly`,`diglycine`],[`peptide`,`dipeptide`,`amide bond`],`The simplest dipeptide: two glycines joined by a peptide (amide) bond. The C–N bond has partial double-bond character, so the six atoms of the peptide unit lie in a plane.`,{facts:[`Planar trans peptide bond`]}),o(`gly-ala-ser`,`Gly-Ala-Ser tripeptide`,`C8H15N3O5`,`biochem`,`Gly-Ala-Ser`,`polar`,[`tripeptide`,`glycylalanylserine`],[`peptide`,`tripeptide`,`amide bond`],`A short peptide with an N-terminal glycine, a central L-alanine and a C-terminal L-serine. Two planar peptide bonds join the residues; the backbone twists only at the φ and ψ bonds around each α-carbon.`,{facts:[`N-terminus → C-terminus: Gly–Ala–Ser`,`Two peptide bonds`]}),o(`palmitic-acid`,`Palmitic acid (hexadecanoic acid)`,`C16H32O2`,`biochem`,`CH₃(CH₂)₁₄COOH`,`polar`,[`hexadecanoic acid`,`palmitate`],[`fatty acid`,`saturated`,`lipid`],`A saturated 16-carbon fatty acid. The fully extended zig-zag tail packs tightly against its neighbours, which is why saturated fats are solid at room temperature.`,{facts:[`Saturated C16 chain`,`mp ≈ 63 °C`]}),o(`cholesterol`,`Cholesterol`,`C27H46O`,`biochem`,`C₂₇H₄₆O`,`polar`,[`cholesterin`],[`steroid`,`lipid`,`membrane`],`A rigid four-ring steroid with a single OH head. It slips between phospholipids to regulate membrane fluidity and is the precursor of steroid hormones and bile acids.`,{facts:[`Eight stereocentres`,`Amphipathic: OH head, hydrocarbon body`]})]})))()}function u(e){return e.massIsMassNumber?`[${e.mass}]`:String(e.mass)}var d,f,p,m,h;function g(){return(g=t((()=>{d=[[1,`H`,`Hydrogen`,1.008,!1,`nonmetal`,1,1,`s`,2.2,31,13.5984,.7542,!1,[-1,1],`gas`],[2,`He`,`Helium`,4.002602,!1,`noble-gas`,18,1,`s`,null,28,24.5874,null,!0,[],`gas`],[3,`Li`,`Lithium`,6.94,!1,`alkali-metal`,1,2,`s`,.98,128,5.3917,.618,!1,[1],`solid`],[4,`Be`,`Beryllium`,9.0121831,!1,`alkaline-earth`,2,2,`s`,1.57,96,9.3227,null,!0,[2],`solid`],[5,`B`,`Boron`,10.81,!1,`metalloid`,13,2,`p`,2.04,84,8.298,.2797,!1,[3],`solid`],[6,`C`,`Carbon`,12.011,!1,`nonmetal`,14,2,`p`,2.55,76,11.2603,1.2621,!1,[-4,2,4],`solid`],[7,`N`,`Nitrogen`,14.007,!1,`nonmetal`,15,2,`p`,3.04,71,14.5341,null,!0,[-3,3,5],`gas`],[8,`O`,`Oxygen`,15.999,!1,`nonmetal`,16,2,`p`,3.44,66,13.6181,1.4611,!1,[-2,-1],`gas`],[9,`F`,`Fluorine`,18.998403162,!1,`halogen`,17,2,`p`,3.98,57,17.4228,3.4012,!1,[-1],`gas`],[10,`Ne`,`Neon`,20.1797,!1,`noble-gas`,18,2,`p`,null,58,21.5645,null,!0,[],`gas`],[11,`Na`,`Sodium`,22.98976928,!1,`alkali-metal`,1,3,`s`,.93,166,5.1391,.5479,!1,[1],`solid`],[12,`Mg`,`Magnesium`,24.305,!1,`alkaline-earth`,2,3,`s`,1.31,141,7.6462,null,!0,[2],`solid`],[13,`Al`,`Aluminum`,26.981538,!1,`post-transition`,13,3,`p`,1.61,121,5.9858,.4328,!1,[3],`solid`],[14,`Si`,`Silicon`,28.085,!1,`metalloid`,14,3,`p`,1.9,111,8.1517,1.3895,!1,[-4,4],`solid`],[15,`P`,`Phosphorus`,30.973761998,!1,`nonmetal`,15,3,`p`,2.19,107,10.4867,.7466,!1,[-3,3,5],`solid`],[16,`S`,`Sulfur`,32.06,!1,`nonmetal`,16,3,`p`,2.58,105,10.36,2.0771,!1,[-2,2,4,6],`solid`],[17,`Cl`,`Chlorine`,35.45,!1,`halogen`,17,3,`p`,3.16,102,12.9676,3.6127,!1,[-1,1,3,5,7],`gas`],[18,`Ar`,`Argon`,39.948,!1,`noble-gas`,18,3,`p`,null,106,15.7596,null,!0,[],`gas`],[19,`K`,`Potassium`,39.0983,!1,`alkali-metal`,1,4,`s`,.82,203,4.3407,.5015,!1,[1],`solid`],[20,`Ca`,`Calcium`,40.078,!1,`alkaline-earth`,2,4,`s`,1,176,6.1132,.0245,!1,[2],`solid`],[21,`Sc`,`Scandium`,44.955907,!1,`transition-metal`,3,4,`d`,1.36,170,6.5615,.188,!1,[3],`solid`],[22,`Ti`,`Titanium`,47.867,!1,`transition-metal`,4,4,`d`,1.54,160,6.8281,.079,!1,[2,3,4],`solid`],[23,`V`,`Vanadium`,50.9415,!1,`transition-metal`,5,4,`d`,1.63,153,6.7462,.525,!1,[2,3,4,5],`solid`],[24,`Cr`,`Chromium`,51.9961,!1,`transition-metal`,6,4,`d`,1.66,139,6.7665,.666,!1,[2,3,6],`solid`],[25,`Mn`,`Manganese`,54.938043,!1,`transition-metal`,7,4,`d`,1.55,150,7.434,null,!0,[2,4,7],`solid`],[26,`Fe`,`Iron`,55.845,!1,`transition-metal`,8,4,`d`,1.83,142,7.9025,.151,!1,[2,3],`solid`],[27,`Co`,`Cobalt`,58.933194,!1,`transition-metal`,9,4,`d`,1.88,138,7.881,.6623,!1,[2,3],`solid`],[28,`Ni`,`Nickel`,58.6934,!1,`transition-metal`,10,4,`d`,1.91,124,7.6399,1.156,!1,[2],`solid`],[29,`Cu`,`Copper`,63.546,!1,`transition-metal`,11,4,`d`,1.9,132,7.7264,1.235,!1,[1,2],`solid`],[30,`Zn`,`Zinc`,65.38,!1,`transition-metal`,12,4,`d`,1.65,122,9.3942,null,!0,[2],`solid`],[31,`Ga`,`Gallium`,69.723,!1,`post-transition`,13,4,`p`,1.81,122,5.9993,.301,!1,[3],`solid`],[32,`Ge`,`Germanium`,72.63,!1,`metalloid`,14,4,`p`,2.01,120,7.8994,1.2327,!1,[-4,2,4],`solid`],[33,`As`,`Arsenic`,74.921595,!1,`metalloid`,15,4,`p`,2.18,119,9.7886,.804,!1,[-3,3,5],`solid`],[34,`Se`,`Selenium`,78.971,!1,`nonmetal`,16,4,`p`,2.55,120,9.7524,2.0207,!1,[-2,2,4,6],`solid`],[35,`Br`,`Bromine`,79.904,!1,`halogen`,17,4,`p`,2.96,120,11.8138,3.3636,!1,[-1,1,3,5],`liquid`],[36,`Kr`,`Krypton`,83.798,!1,`noble-gas`,18,4,`p`,3,116,13.9996,null,!0,[2],`gas`],[37,`Rb`,`Rubidium`,85.4678,!1,`alkali-metal`,1,5,`s`,.82,220,4.1771,.4859,!1,[1],`solid`],[38,`Sr`,`Strontium`,87.62,!1,`alkaline-earth`,2,5,`s`,.95,195,5.6949,.048,!1,[2],`solid`],[39,`Y`,`Yttrium`,88.905838,!1,`transition-metal`,3,5,`d`,1.22,190,6.2173,.307,!1,[3],`solid`],[40,`Zr`,`Zirconium`,91.222,!1,`transition-metal`,4,5,`d`,1.33,175,6.6341,.426,!1,[4],`solid`],[41,`Nb`,`Niobium`,92.90637,!1,`transition-metal`,5,5,`d`,1.6,164,6.7588,.9174,!1,[5],`solid`],[42,`Mo`,`Molybdenum`,95.95,!1,`transition-metal`,6,5,`d`,2.16,154,7.0924,.748,!1,[4,6],`solid`],[43,`Tc`,`Technetium`,97,!0,`transition-metal`,7,5,`d`,1.9,147,7.1194,.55,!1,[4,7],`solid`],[44,`Ru`,`Ruthenium`,101.07,!1,`transition-metal`,8,5,`d`,2.2,146,7.3605,1.05,!1,[3,4],`solid`],[45,`Rh`,`Rhodium`,102.9055,!1,`transition-metal`,9,5,`d`,2.28,142,7.4589,1.137,!1,[3],`solid`],[46,`Pd`,`Palladium`,106.42,!1,`transition-metal`,10,5,`d`,2.2,139,8.3368,.562,!1,[2,4],`solid`],[47,`Ag`,`Silver`,107.8682,!1,`transition-metal`,11,5,`d`,1.93,145,7.5762,1.302,!1,[1],`solid`],[48,`Cd`,`Cadmium`,112.414,!1,`transition-metal`,12,5,`d`,1.69,144,8.9938,null,!0,[2],`solid`],[49,`In`,`Indium`,114.818,!1,`post-transition`,13,5,`p`,1.78,142,5.7864,.384,!1,[3],`solid`],[50,`Sn`,`Tin`,118.71,!1,`post-transition`,14,5,`p`,1.96,139,7.3439,1.1121,!1,[2,4],`solid`],[51,`Sb`,`Antimony`,121.76,!1,`metalloid`,15,5,`p`,2.05,139,8.6084,1.046,!1,[-3,3,5],`solid`],[52,`Te`,`Tellurium`,127.6,!1,`metalloid`,16,5,`p`,2.1,138,9.0098,1.9709,!1,[-2,2,4,6],`solid`],[53,`I`,`Iodine`,126.90447,!1,`halogen`,17,5,`p`,2.66,139,10.4512,3.059,!1,[-1,1,3,5,7],`solid`],[54,`Xe`,`Xenon`,131.293,!1,`noble-gas`,18,5,`p`,2.6,140,12.1298,null,!0,[2,4,6],`gas`],[55,`Cs`,`Cesium`,132.90545196,!1,`alkali-metal`,1,6,`s`,.79,244,3.8939,.4716,!1,[1],`solid`],[56,`Ba`,`Barium`,137.327,!1,`alkaline-earth`,2,6,`s`,.89,215,5.2117,.1446,!1,[2],`solid`],[57,`La`,`Lanthanum`,138.90547,!1,`lanthanide`,null,6,`d`,1.1,207,5.5769,.558,!1,[3],`solid`],[58,`Ce`,`Cerium`,140.116,!1,`lanthanide`,null,6,`f`,1.12,204,5.5386,null,!1,[3,4],`solid`],[59,`Pr`,`Praseodymium`,140.90766,!1,`lanthanide`,null,6,`f`,1.13,203,5.4702,null,!1,[3],`solid`],[60,`Nd`,`Neodymium`,144.242,!1,`lanthanide`,null,6,`f`,1.14,201,5.525,null,!1,[3],`solid`],[61,`Pm`,`Promethium`,145,!0,`lanthanide`,null,6,`f`,null,199,5.5819,null,!1,[3],`solid`],[62,`Sm`,`Samarium`,150.36,!1,`lanthanide`,null,6,`f`,1.17,198,5.6437,null,!1,[3],`solid`],[63,`Eu`,`Europium`,151.964,!1,`lanthanide`,null,6,`f`,null,198,5.6704,null,!1,[2,3],`solid`],[64,`Gd`,`Gadolinium`,157.249,!1,`lanthanide`,null,6,`f`,1.2,196,6.1498,null,!1,[3],`solid`],[65,`Tb`,`Terbium`,158.925354,!1,`lanthanide`,null,6,`f`,null,194,5.8638,null,!1,[3],`solid`],[66,`Dy`,`Dysprosium`,162.5,!1,`lanthanide`,null,6,`f`,1.22,192,5.9391,null,!1,[3],`solid`],[67,`Ho`,`Holmium`,164.930329,!1,`lanthanide`,null,6,`f`,1.23,192,6.0215,null,!1,[3],`solid`],[68,`Er`,`Erbium`,167.259,!1,`lanthanide`,null,6,`f`,1.24,189,6.1077,null,!1,[3],`solid`],[69,`Tm`,`Thulium`,168.934219,!1,`lanthanide`,null,6,`f`,1.25,190,6.1844,null,!1,[3],`solid`],[70,`Yb`,`Ytterbium`,173.045,!1,`lanthanide`,null,6,`f`,null,187,6.2542,null,!1,[3],`solid`],[71,`Lu`,`Lutetium`,174.96669,!1,`lanthanide`,null,6,`f`,1.27,187,5.4259,.239,!1,[3],`solid`],[72,`Hf`,`Hafnium`,178.486,!1,`transition-metal`,4,6,`d`,1.3,175,6.8251,.178,!1,[4],`solid`],[73,`Ta`,`Tantalum`,180.94788,!1,`transition-metal`,5,6,`d`,1.5,170,7.5496,.322,!1,[5],`solid`],[74,`W`,`Tungsten`,183.84,!1,`transition-metal`,6,6,`d`,2.36,162,7.864,.8163,!1,[4,6],`solid`],[75,`Re`,`Rhenium`,186.207,!1,`transition-metal`,7,6,`d`,1.9,151,7.8335,.15,!1,[4,7],`solid`],[76,`Os`,`Osmium`,190.23,!1,`transition-metal`,8,6,`d`,2.2,144,8.4382,1.1,!1,[4,8],`solid`],[77,`Ir`,`Iridium`,192.217,!1,`transition-metal`,9,6,`d`,2.2,141,8.967,1.5638,!1,[3,4],`solid`],[78,`Pt`,`Platinum`,195.084,!1,`transition-metal`,10,6,`d`,2.28,136,8.9588,2.128,!1,[2,4],`solid`],[79,`Au`,`Gold`,196.96657,!1,`transition-metal`,11,6,`d`,2.54,136,9.2256,2.3086,!1,[1,3],`solid`],[80,`Hg`,`Mercury`,200.592,!1,`transition-metal`,12,6,`d`,2,132,10.4375,null,!0,[1,2],`liquid`],[81,`Tl`,`Thallium`,204.38,!1,`post-transition`,13,6,`p`,1.62,145,6.1083,.32,!1,[1,3],`solid`],[82,`Pb`,`Lead`,207.2,!1,`post-transition`,14,6,`p`,2.33,146,7.4167,.3567,!1,[2,4],`solid`],[83,`Bi`,`Bismuth`,208.9804,!1,`post-transition`,15,6,`p`,2.02,148,7.2855,.9424,!1,[3,5],`solid`],[84,`Po`,`Polonium`,209,!0,`post-transition`,16,6,`p`,2,140,8.4181,1.9,!1,[2,4],`solid`],[85,`At`,`Astatine`,210,!0,`halogen`,17,6,`p`,2.2,150,9.3175,2.416,!1,[-1,1],`solid`],[86,`Rn`,`Radon`,222,!0,`noble-gas`,18,6,`p`,null,150,10.7485,null,!0,[],`gas`],[87,`Fr`,`Francium`,223,!0,`alkali-metal`,1,7,`s`,.7,260,4.0727,null,!1,[1],`solid`],[88,`Ra`,`Radium`,226,!0,`alkaline-earth`,2,7,`s`,.9,221,5.2784,null,!1,[2],`solid`],[89,`Ac`,`Actinium`,227,!0,`actinide`,null,7,`d`,1.1,215,5.3802,null,!1,[3],`solid`],[90,`Th`,`Thorium`,232.0377,!1,`actinide`,null,7,`f`,1.3,206,6.3067,null,!1,[4],`solid`],[91,`Pa`,`Protactinium`,231.03588,!1,`actinide`,null,7,`f`,1.5,200,5.89,null,!1,[5],`solid`],[92,`U`,`Uranium`,238.02891,!1,`actinide`,null,7,`f`,1.38,196,6.194,null,!1,[3,4,5,6],`solid`],[93,`Np`,`Neptunium`,237,!0,`actinide`,null,7,`f`,1.36,190,6.2655,null,!1,[3,4,5,6],`solid`],[94,`Pu`,`Plutonium`,244,!0,`actinide`,null,7,`f`,1.28,187,6.0258,null,!1,[3,4,5,6],`solid`],[95,`Am`,`Americium`,243,!0,`actinide`,null,7,`f`,null,180,5.9738,null,!1,[3],`solid`],[96,`Cm`,`Curium`,247,!0,`actinide`,null,7,`f`,null,169,5.9922,null,!1,[3],`solid`],[97,`Bk`,`Berkelium`,247,!0,`actinide`,null,7,`f`,null,null,6.1978,null,!1,[3],`solid`],[98,`Cf`,`Californium`,251,!0,`actinide`,null,7,`f`,null,null,6.2819,null,!1,[3],`solid`],[99,`Es`,`Einsteinium`,252,!0,`actinide`,null,7,`f`,null,null,6.3684,null,!1,[3],`solid`],[100,`Fm`,`Fermium`,257,!0,`actinide`,null,7,`f`,null,null,6.5,null,!1,[3],`solid`],[101,`Md`,`Mendelevium`,258,!0,`actinide`,null,7,`f`,null,null,6.58,null,!1,[3],`solid`],[102,`No`,`Nobelium`,259,!0,`actinide`,null,7,`f`,null,null,6.6262,null,!1,[2,3],`solid`],[103,`Lr`,`Lawrencium`,266,!0,`actinide`,null,7,`f`,null,null,4.96,null,!1,[3],`solid`],[104,`Rf`,`Rutherfordium`,267,!0,`transition-metal`,4,7,`d`,null,null,null,null,!1,[4],`unknown`],[105,`Db`,`Dubnium`,268,!0,`transition-metal`,5,7,`d`,null,null,null,null,!1,[],`unknown`],[106,`Sg`,`Seaborgium`,269,!0,`transition-metal`,6,7,`d`,null,null,null,null,!1,[],`unknown`],[107,`Bh`,`Bohrium`,270,!0,`transition-metal`,7,7,`d`,null,null,null,null,!1,[],`unknown`],[108,`Hs`,`Hassium`,269,!0,`transition-metal`,8,7,`d`,null,null,null,null,!1,[],`unknown`],[109,`Mt`,`Meitnerium`,278,!0,`transition-metal`,9,7,`d`,null,null,null,null,!1,[],`unknown`],[110,`Ds`,`Darmstadtium`,281,!0,`transition-metal`,10,7,`d`,null,null,null,null,!1,[],`unknown`],[111,`Rg`,`Roentgenium`,282,!0,`transition-metal`,11,7,`d`,null,null,null,null,!1,[],`unknown`],[112,`Cn`,`Copernicium`,285,!0,`transition-metal`,12,7,`d`,null,null,null,null,!1,[],`unknown`],[113,`Nh`,`Nihonium`,286,!0,`post-transition`,13,7,`p`,null,null,null,null,!1,[],`unknown`],[114,`Fl`,`Flerovium`,289,!0,`post-transition`,14,7,`p`,null,null,null,null,!1,[],`unknown`],[115,`Mc`,`Moscovium`,290,!0,`post-transition`,15,7,`p`,null,null,null,null,!1,[],`unknown`],[116,`Lv`,`Livermorium`,293,!0,`post-transition`,16,7,`p`,null,null,null,null,!1,[],`unknown`],[117,`Ts`,`Tennessine`,294,!0,`halogen`,17,7,`p`,null,null,null,null,!1,[],`unknown`],[118,`Og`,`Oganesson`,294,!0,`noble-gas`,18,7,`p`,null,null,null,null,!1,[],`unknown`]],f=d.map(e=>({z:e[0],symbol:e[1],name:e[2],mass:e[3],massIsMassNumber:e[4],category:e[5],group:e[6],period:e[7],block:e[8],electronegativity:e[9],radius:e[10],ie1:e[11],electronAffinity:e[12],eaUnbound:e[13],oxidationStates:e[14],phase:e[15]})),p=Object.fromEntries(f.map(e=>[e.symbol,e])),Object.fromEntries(f.map(e=>[e.z,e])),m={"alkali-metal":`Alkali metal`,"alkaline-earth":`Alkaline earth metal`,"transition-metal":`Transition metal`,"post-transition":`Post-transition metal`,metalloid:`Metalloid`,nonmetal:`Reactive nonmetal`,halogen:`Halogen`,"noble-gas":`Noble gas`,lanthanide:`Lanthanide`,actinide:`Actinide`},h={"alkali-metal":`#ff6b6b`,"alkaline-earth":`#ffb347`,"transition-metal":`#4fd8ff`,"post-transition":`#7fa6ff`,metalloid:`#5ee6c4`,nonmetal:`#7cff9b`,halogen:`#f6e05e`,"noble-gas":`#c792ff`,lanthanide:`#ff8fd0`,actinide:`#ff9a7a`}})))()}function _(e){let t=``;for(let n of e.normalize(`NFKC`).toLowerCase()){let e=b.indexOf(n),r=x.indexOf(n);t+=e>=0?String(e):r>=0?String(r):n===`⁺`?`+`:n===`⁻`||n===`−`?`-`:n}return t.replace(/[\s_,'’()[\]{}^.]/g,``).replace(/-(?=.)/g,``).trim()}function v(e){let t=_(e);if(!t)return null;for(let e of S)if(e.keys.includes(t))return e.rec;if(t.length>=3){for(let e of S)if(e.keys.some(e=>e.startsWith(t)))return e.rec;for(let e of S)if(e.keys.some(e=>e.includes(t)))return e.rec}return null}function y(e){let t=e.trim().toLowerCase();if(!t)return null;if(/^\d{1,3}$/.test(t)){let e=f.find(e=>e.z===Number(t));return e?e.symbol:null}let n=f.find(e=>e.symbol.toLowerCase()===t);if(n)return n.symbol;let r=f.find(e=>e.name.toLowerCase()===t);return r?r.symbol:C[t]??null}var b,x,S,C;function w(){return(w=t((()=>{l(),g(),b=`₀₁₂₃₄₅₆₇₈₉`,x=`⁰¹²³⁴⁵⁶⁷⁸⁹`,S=c.map(e=>({rec:e,keys:[e.id,e.name,e.formula,e.display,...e.aliases].map(_)})),C={aluminium:`Al`,sulphur:`S`,caesium:`Cs`,cesium:`Cs`,aluminum:`Al`,wolfram:`W`,quicksilver:`Hg`,natrium:`Na`,kalium:`K`}})))()}var T;function ee(){return(ee=t((()=>{T={hydrogen:`hydrogen
  Fluorite

  2  1  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7414    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
M  END
`,nitrogen:`nitrogen
  Fluorite

  2  1  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.0977    0.0000    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  3  0
M  END
`,oxygen:`oxygen
  Fluorite

  2  1  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.2075    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
M  END
`,"hydrogen-chloride":`hydrogen-chloride
  Fluorite

  2  1  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    1.2746    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
M  END
`,"carbon-dioxide":`carbon-dioxide
  Fluorite

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000    1.1600 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -1.1600 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  1  3  2  0
M  END
`,"beryllium-chloride":`beryllium-chloride
  Fluorite

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Be  0  0  0  0  0  2  0  0  0  0  0  0
    0.0000    0.0000    1.7910 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -1.7910 Cl  0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
M  END
`,"hydrogen-cyanide":`hydrogen-cyanide
  Fluorite

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -1.0655 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000    1.1532 N   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  3  0
M  END
`,"boron-trifluoride":`boron-trifluoride
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 B   0  0  0  0  0  0  0  0  0  0  0  0
    1.3070    0.0000    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6535    1.1319    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6535   -1.1319    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
M  END
`,"sulfur-trioxide":`sulfur-trioxide
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 S   0  0  0  0  0  6  0  0  0  0  0  0
    1.4180    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7090    1.2280    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7090   -1.2280    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  1  3  2  0
  1  4  2  0
M  END
`,nitrate:`nitrate
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.2500    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6250    1.0825    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6250   -1.0825    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  1  3  1  0
  1  4  1  0
M  CHG  3   1   1   3  -1   4  -1
M  END
`,carbonate:`carbonate
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2900    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6450    1.1172    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6450   -1.1172    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  1  3  1  0
  1  4  1  0
M  CHG  2   3  -1   4  -1
M  END
`,formaldehyde:`formaldehyde
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000    1.2047 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.9347    0.0000   -0.5818 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9347    0.0000   -0.5818 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  1  3  1  0
  1  4  1  0
M  END
`,"sulfur-dioxide":`sulfur-dioxide
  Fluorite

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 S   0  0  0  0  0  4  0  0  0  0  0  0
    1.2349    0.0000    0.7226 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2349    0.0000    0.7226 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  1  3  2  0
M  END
`,ozone:`ozone
  Fluorite

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.0829    0.0000    0.6665 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0829    0.0000    0.6665 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  1  3  1  0
M  CHG  2   1   1   3  -1
M  END
`,methane:`methane
  Fluorite

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6276    0.6276    0.6276 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.6276   -0.6276   -0.6276 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6276    0.6276   -0.6276 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6276   -0.6276    0.6276 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
M  END
`,"carbon-tetrachloride":`carbon-tetrachloride
  Fluorite

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.0202    1.0202    1.0202 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    1.0202   -1.0202   -1.0202 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -1.0202    1.0202   -1.0202 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -1.0202   -1.0202    1.0202 Cl  0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
M  END
`,ammonium:`ammonium
  Fluorite

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.5947    0.5947    0.5947 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5947   -0.5947   -0.5947 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5947    0.5947   -0.5947 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5947   -0.5947    0.5947 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
M  CHG  1   1   1
M  END
`,sulfate:`sulfate
  Fluorite

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 S   0  0  0  0  0  6  0  0  0  0  0  0
    0.8545    0.8545    0.8545 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.8545   -0.8545   -0.8545 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8545    0.8545   -0.8545 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8545   -0.8545    0.8545 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  1  3  2  0
  1  4  1  0
  1  5  1  0
M  CHG  2   4  -1   5  -1
M  END
`,ammonia:`ammonia
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.9377    0.0000   -0.3816 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4689    0.8121   -0.3816 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4689   -0.8121   -0.3816 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
M  END
`,"phosphorus-trichloride":`phosphorus-trichloride
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 P   0  0  0  0  0  0  0  0  0  0  0  0
    1.8107    0.0000   -0.9461 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -0.9054    1.5681   -0.9461 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -0.9054   -1.5681   -0.9461 Cl  0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
M  END
`,hydronium:`hydronium
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.9304    0.0000   -0.2947 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4652    0.8058   -0.2947 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4652   -0.8058   -0.2947 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
M  CHG  1   1   1
M  END
`,water:`water
  Fluorite

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.7570    0.0000    0.5859 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7570    0.0000    0.5859 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
M  END
`,"hydrogen-sulfide":`hydrogen-sulfide
  Fluorite

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 S   0  0  0  0  0  0  0  0  0  0  0  0
    0.9616    0.0000    0.9269 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9616    0.0000    0.9269 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
M  END
`,"phosphorus-pentachloride":`phosphorus-pentachloride
  Fluorite

  6  5  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 P   0  0  0  0  0  5  0  0  0  0  0  0
    0.0000    0.0000    2.1240 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -2.1240 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    2.0200    0.0000    0.0000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -1.0100    1.7494    0.0000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -1.0100   -1.7494    0.0000 Cl  0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
M  END
`,"phosphorus-pentafluoride":`phosphorus-pentafluoride
  Fluorite

  6  5  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 P   0  0  0  0  0  5  0  0  0  0  0  0
    0.0000    0.0000    1.5770 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -1.5770 F   0  0  0  0  0  0  0  0  0  0  0  0
    1.5340    0.0000    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7670    1.3285    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7670   -1.3285    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
M  END
`,"sulfur-tetrafluoride":`sulfur-tetrafluoride
  Fluorite

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 S   0  0  0  0  0  4  0  0  0  0  0  0
   -0.0991    0.0000    1.6430 F   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0991    0.0000   -1.6430 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.9765    1.1973    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.9765   -1.1973    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
M  END
`,"chlorine-trifluoride":`chlorine-trifluoride
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Cl  0  0  0  0  0  3  0  0  0  0  0  0
   -0.0741    0.0000    1.6964 F   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0741    0.0000   -1.6964 F   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5980    0.0000    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
M  END
`,"xenon-difluoride":`xenon-difluoride
  Fluorite

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Xe  0  0  0  0  0  2  0  0  0  0  0  0
    0.0000    0.0000    1.9770 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -1.9770 F   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
M  END
`,triiodide:`triiodide
  Fluorite

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 I   0  0  0  0  0  2  0  0  0  0  0  0
    0.0000    0.0000    2.9200 I   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -2.9200 I   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
M  CHG  1   1  -1
M  END
`,"sulfur-hexafluoride":`sulfur-hexafluoride
  Fluorite

  7  6  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 S   0  0  0  0  0  6  0  0  0  0  0  0
    1.5610    0.0000    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5610    0.0000    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    1.5610    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -1.5610    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000    1.5610 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -1.5610 F   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
M  END
`,"bromine-pentafluoride":`bromine-pentafluoride
  Fluorite

  6  5  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Br  0  0  0  0  0  5  0  0  0  0  0  0
    0.0000    0.0000    1.6890 F   0  0  0  0  0  0  0  0  0  0  0  0
    1.7667    0.0000    0.1608 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    1.7667    0.1608 F   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7667    0.0000    0.1608 F   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0000   -1.7667    0.1608 F   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
M  END
`,"xenon-tetrafluoride":`xenon-tetrafluoride
  Fluorite

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 Xe  0  0  0  0  0  4  0  0  0  0  0  0
    1.9530    0.0000    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9530    0.0000    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    1.9530    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -1.9530    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
M  END
`,"iodine-heptafluoride":`iodine-heptafluoride
  Fluorite

  8  7  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 I   0  0  0  0  0  7  0  0  0  0  0  0
    0.0000    0.0000    1.7860 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -1.7860 F   0  0  0  0  0  0  0  0  0  0  0  0
    1.8580    0.0000    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.5742    1.7671    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5032    1.0921    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5032   -1.0921    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
    0.5742   -1.7671    0.0000 F   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  1  8  1  0
M  END
`,"sodium-chloride":`sodium-chloride
  Fluorite

 18 33  0  0  0  0  0  0  0  0999 V2000
   -2.8200   -2.8200   -1.4100 Na  0  0  0  0  0  3  0  0  0  0  0  0
   -2.8200   -2.8200    1.4100 Cl  0  0  0  0  0  3  0  0  0  0  0  0
   -2.8200    0.0000   -1.4100 Cl  0  0  0  0  0  4  0  0  0  0  0  0
   -2.8200    0.0000    1.4100 Na  0  0  0  0  0  4  0  0  0  0  0  0
   -2.8200    2.8200   -1.4100 Na  0  0  0  0  0  3  0  0  0  0  0  0
   -2.8200    2.8200    1.4100 Cl  0  0  0  0  0  3  0  0  0  0  0  0
    0.0000   -2.8200   -1.4100 Cl  0  0  0  0  0  4  0  0  0  0  0  0
    0.0000   -2.8200    1.4100 Na  0  0  0  0  0  4  0  0  0  0  0  0
    0.0000    0.0000   -1.4100 Na  0  0  0  0  0  5  0  0  0  0  0  0
    0.0000    0.0000    1.4100 Cl  0  0  0  0  0  5  0  0  0  0  0  0
    0.0000    2.8200   -1.4100 Cl  0  0  0  0  0  4  0  0  0  0  0  0
    0.0000    2.8200    1.4100 Na  0  0  0  0  0  4  0  0  0  0  0  0
    2.8200   -2.8200   -1.4100 Na  0  0  0  0  0  3  0  0  0  0  0  0
    2.8200   -2.8200    1.4100 Cl  0  0  0  0  0  3  0  0  0  0  0  0
    2.8200    0.0000   -1.4100 Cl  0  0  0  0  0  4  0  0  0  0  0  0
    2.8200    0.0000    1.4100 Na  0  0  0  0  0  4  0  0  0  0  0  0
    2.8200    2.8200   -1.4100 Na  0  0  0  0  0  3  0  0  0  0  0  0
    2.8200    2.8200    1.4100 Cl  0  0  0  0  0  3  0  0  0  0  0  0
  1  7  1  0
  1  3  1  0
  1  2  1  0
  2  8  1  0
  2  4  1  0
  3  9  1  0
  3  5  1  0
  3  4  1  0
  4 10  1  0
  4  6  1  0
  5 11  1  0
  5  6  1  0
  6 12  1  0
  7 13  1  0
  7  9  1  0
  7  8  1  0
  8 14  1  0
  8 10  1  0
  9 15  1  0
  9 11  1  0
  9 10  1  0
 10 16  1  0
 10 12  1  0
 11 17  1  0
 11 12  1  0
 12 18  1  0
 13 15  1  0
 13 14  1  0
 14 16  1  0
 15 17  1  0
 15 16  1  0
 16 18  1  0
 17 18  1  0
M  END
`,ethane:`ethane
  Fluorite

  8  7  0  0  0  0  0  0  0  0999 V2000
   -0.7538    0.0574    0.0043 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.7538   -0.0574   -0.0043 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0621    1.0468    0.3551 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1928   -0.6950    0.6663 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1564   -0.0922   -1.0020 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0621   -1.0468   -0.3551 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.1928    0.6950   -0.6663 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.1564    0.0922    1.0020 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
  2  6  1  0
  2  7  1  0
  2  8  1  0
M  END
`,propane:`propane
  Fluorite

 11 10  0  0  0  0  0  0  0  0999 V2000
   -1.2394    0.2531    0.1861 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0384   -0.5439   -0.2943 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2684    0.1574    0.0359 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2089    0.3928    1.2715 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1670   -0.2717   -0.0629 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2699    1.2400   -0.2865 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1090   -0.6927   -1.3774 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0483   -1.5353    0.1721 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.3782    0.2941    1.1165 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1172   -0.4352   -0.3195 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.3172    1.1413   -0.4415 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
  2  7  1  0
  2  8  1  0
  3  9  1  0
  3 10  1  0
  3 11  1  0
M  END
`,butane:`butane
  Fluorite

 14 13  0  0  0  0  0  0  0  0999 V2000
   -1.8611   -0.1902   -0.4956 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6541    0.1630    0.3588 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6541   -0.1630   -0.3588 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.8611    0.1902    0.4956 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8540    0.3707   -1.4356 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8746   -1.2588   -0.7328 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.7863    0.0512    0.0371 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6879    1.2307    0.6052 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7084   -0.3897    1.3040 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.6879   -1.2307   -0.6052 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7084    0.3897   -1.3040 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.8540   -0.3707    1.4356 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.8746    1.2588    0.7328 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.7863   -0.0512   -0.0371 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  2  8  1  0
  2  9  1  0
  3 10  1  0
  3 11  1  0
  4 12  1  0
  4 13  1  0
  4 14  1  0
M  END
`,isobutane:`isobutane
  Fluorite

 14 13  0  0  0  0  0  0  0  0999 V2000
    1.4488   -0.0851   -0.0081 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0202   -0.0147    0.4033 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7928   -1.2060   -0.1587 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6456    1.2986   -0.0616 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.0120    0.7523    0.4174 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.5599   -0.0494   -1.0972 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9082   -1.0128    0.3489 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0741   -0.0540    1.4981 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8405   -1.1742    0.1585 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7706   -1.2148   -1.2538 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3645   -2.1493    0.1962 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1115    2.1551    0.3631 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6176    1.3891   -1.1529 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6913    1.3651    0.2570 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  2  8  1  0
  3  9  1  0
  3 10  1  0
  3 11  1  0
  4 12  1  0
  4 13  1  0
  4 14  1  0
M  END
`,pentane:`pentane
  Fluorite

 17 16  0  0  0  0  0  0  0  0999 V2000
   -2.4476    0.5476   -0.2768 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2931   -0.4261   -0.1020 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0295    0.3074    0.1195 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.1873   -0.6749    0.2948 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.5051    0.0507    0.5154 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.3832    0.0018   -0.4338 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5668    1.1782    0.6100 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2846    1.1982   -1.1420 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2216   -1.0626   -0.9916 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5023   -1.0824    0.7508 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.2321    0.9657   -0.7341 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0485    0.9459    1.0079 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2723   -1.3128   -0.5927 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.9916   -1.3327    1.1497 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.7465    0.6934   -0.3373 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.3190   -0.6707    0.6383 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.4643    0.6734    1.4148 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  1  6  1  0
  1  7  1  0
  1  8  1  0
  2  9  1  0
  2 10  1  0
  3 11  1  0
  3 12  1  0
  4 13  1  0
  4 14  1  0
  5 15  1  0
  5 16  1  0
  5 17  1  0
M  END
`,hexane:`hexane
  Fluorite

 20 19  0  0  0  0  0  0  0  0999 V2000
   -3.1478    0.2878   -0.4952 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8698    0.2242    0.3258 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6417    0.0317   -0.5636 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6417   -0.0317    0.2660 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.8698   -0.2242   -0.6235 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.1478   -0.2878    0.1976 C   0  0  0  0  0  0  0  0  0  0  0  0
   -4.0132    0.4257    0.1606 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.1196    1.1242   -1.2009 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.2958   -0.6364   -1.0630 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7685    1.1491    0.9056 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9437   -0.6018    1.0427 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7500   -0.8925   -1.1443 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5748    0.8583   -1.2815 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7500    0.8925    0.8467 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5748   -0.8583    0.9839 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7685   -1.1491   -1.2032 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9437    0.6018   -1.3404 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.2958    0.6364    0.7653 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.0132   -0.4257   -0.4583 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.1196   -1.1242    0.9032 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  1  7  1  0
  1  8  1  0
  1  9  1  0
  2 10  1  0
  2 11  1  0
  3 12  1  0
  3 13  1  0
  4 14  1  0
  4 15  1  0
  5 16  1  0
  5 17  1  0
  6 18  1  0
  6 19  1  0
  6 20  1  0
M  END
`,octane:`octane
  Fluorite

 26 25  0  0  0  0  0  0  0  0999 V2000
   -4.3966    0.4705    0.3414 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.0792   -0.1278    0.8081 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9089    0.3601   -0.0456 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5856   -0.2441    0.4271 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.5856    0.2441   -0.4271 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.9089   -0.3601    0.0456 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.0792    0.1278   -0.8081 C   0  0  0  0  0  0  0  0  0  0  0  0
    4.3966   -0.4705   -0.3414 C   0  0  0  0  0  0  0  0  0  0  0  0
   -5.2196    0.1083    0.9655 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.6086    0.1917   -0.6957 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.3763    1.5631    0.4066 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.1442   -1.2211    0.7612 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.9131    0.1427    1.8574 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0820    0.0906   -1.0946 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8509    1.4544    0.0015 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6437   -1.3383    0.3798 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4126    0.0255    1.4761 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.6437    1.3383   -0.3798 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.4126   -0.0255   -1.4761 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.8509   -1.4544   -0.0015 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.0820   -0.0906    1.0946 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.9131   -0.1427   -1.8574 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.1442    1.2211   -0.7612 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.6086   -0.1917    0.6957 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.3763   -1.5631   -0.4066 H   0  0  0  0  0  0  0  0  0  0  0  0
    5.2196   -0.1083   -0.9655 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  6  7  1  0
  7  8  1  0
  1  9  1  0
  1 10  1  0
  1 11  1  0
  2 12  1  0
  2 13  1  0
  3 14  1  0
  3 15  1  0
  4 16  1  0
  4 17  1  0
  5 18  1  0
  5 19  1  0
  6 20  1  0
  6 21  1  0
  7 22  1  0
  7 23  1  0
  8 24  1  0
  8 25  1  0
  8 26  1  0
M  END
`,neopentane:`neopentane
  Fluorite

 17 16  0  0  0  0  0  0  0  0999 V2000
   -0.3439   -1.0982   -1.0163 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3300   -0.4920    1.4164 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.4964    0.3312   -0.0911 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8226    1.2590   -0.3090 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1187   -0.7757   -2.0391 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4079   -1.3569   -0.9750 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.2290   -2.0118   -0.8212 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3937   -0.7370    1.5128 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0947    0.2721    2.1659 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.2432   -1.3918    1.6666 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7730    1.1139    0.6243 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7632    0.6860   -1.0930 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1109   -0.5500    0.1250 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5985    2.0627    0.4014 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8975    1.0537   -0.2517 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6083    1.6348   -1.3158 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  2  5  1  0
  1  6  1  0
  1  7  1  0
  1  8  1  0
  3  9  1  0
  3 10  1  0
  3 11  1  0
  4 12  1  0
  4 13  1  0
  4 14  1  0
  5 15  1  0
  5 16  1  0
  5 17  1  0
M  END
`,cyclopropane:`cyclopropane
  Fluorite

  9  9  0  0  0  0  0  0  0  0999 V2000
   -0.7317   -0.4609   -0.0667 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.7691   -0.3985   -0.0445 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0374    0.8593    0.1112 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2189   -0.6559   -1.0151 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2359   -0.8903    0.7913 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2986   -0.5512   -0.9778 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2816   -0.7856    0.8286 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0712    1.3243    1.0897 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0542    1.5587   -0.7167 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  1  1  0
  1  4  1  0
  1  5  1  0
  2  6  1  0
  2  7  1  0
  3  8  1  0
  3  9  1  0
M  END
`,cyclopentane:`cyclopentane
  Fluorite

 15 15  0  0  0  0  0  0  0  0999 V2000
    0.8519   -0.9500   -0.0104 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6068   -1.0402    0.4350 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1974    0.3576    0.2581 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1790    1.1229   -0.5729 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.1477    0.5378   -0.1216 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.9670   -1.4279   -0.9907 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.5290   -1.4543    0.6856 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6826   -1.3573    1.4808 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1459   -1.7774   -0.1699 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3132    0.8345    1.2388 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1828    0.3334   -0.2168 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3374    0.9267   -1.6399 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.2368    2.2029   -0.4104 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.4275    0.9420    0.8584 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9588    0.7492   -0.8241 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  1  1  0
  1  6  1  0
  1  7  1  0
  2  8  1  0
  2  9  1  0
  3 10  1  0
  3 11  1  0
  4 12  1  0
  4 13  1  0
  5 14  1  0
  5 15  1  0
M  END
`,"cyclohexane-chair":`cyclohexane-chair
  Fluorite

 18 18  0  0  0  0  0  0  0  0999 V2000
    0.8496   -1.1174   -0.4543 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5091   -1.3712    0.1931 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4619   -0.1980   -0.0197 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8496    1.1174    0.4543 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.5091    1.3712   -0.1931 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.4619    0.1980    0.0197 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.5291   -1.9453   -0.2227 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7347   -1.0935   -1.5450 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9503   -2.2847   -0.2213 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3743   -1.5406    1.2685 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7120   -0.1204   -1.0850 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3998   -0.3825    0.5160 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7347    1.0935    1.5450 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5291    1.9453    0.2227 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3743    1.5406   -1.2685 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.9503    2.2847    0.2213 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7120    0.1204    1.0850 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.3998    0.3825   -0.5160 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  6  1  1  0
  1  7  1  0
  1  8  1  0
  2  9  1  0
  2 10  1  0
  3 11  1  0
  3 12  1  0
  4 13  1  0
  4 14  1  0
  5 15  1  0
  5 16  1  0
  6 17  1  0
  6 18  1  0
M  END
`,ethene:`ethene
  Fluorite

  6  5  0  0  0  0  0  0  0  0999 V2000
   -0.6616    0.0164   -0.0897 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6616   -0.0164    0.0897 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2253    0.9309    0.0660 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2073   -0.8707   -0.3956 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2073    0.8707    0.3956 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2253   -0.9309   -0.0660 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  1  3  1  0
  1  4  1  0
  2  5  1  0
  2  6  1  0
M  END
`,ethyne:`ethyne
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.5249   -0.2295   -0.0040 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5249    0.2438    0.3348 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.4570   -0.6498   -0.3048 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4570    0.6641    0.6355 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  3  0
  1  3  1  0
  2  4  1  0
M  END
`,propene:`propene
  Fluorite

  9  8  0  0  0  0  0  0  0  0999 V2000
    1.3524   -0.1321   -0.2744 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.2305   -0.2182    0.4507 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1156    0.2111   -0.0332 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.3507    0.2656   -1.2845 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.3034   -0.4612    0.1330 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.2809   -0.6238    1.4588 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8052   -0.6384   -0.0190 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0813    0.6064   -1.0534 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5160    0.9907    0.6219 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  1  4  1  0
  1  5  1  0
  2  6  1  0
  3  7  1  0
  3  8  1  0
  3  9  1  0
M  END
`,"cis-2-butene":`cis-2-butene
  Fluorite

 12 11  0  0  0  0  0  0  0  0999 V2000
   -1.5711   -0.4512    0.1314 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6896    0.5976   -0.4652 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6470    0.6931   -0.3875 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.5934   -0.2251    0.3154 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2886    0.0156    0.8135 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0254   -1.2140    0.6900 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1335   -0.9539   -0.6618 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2169    1.3682   -1.0270 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.1211    1.5352   -0.8910 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.3091   -0.6365   -0.4033 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1540    0.3330    1.0719 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.1005   -1.0621    0.8136 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  3  4  1  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  2  8  1  0
  3  9  1  0
  4 10  1  0
  4 11  1  0
  4 12  1  0
M  END
`,"trans-2-butene":`trans-2-butene
  Fluorite

 12 11  0  0  0  0  0  0  0  0999 V2000
   -1.9451   -0.1372   -0.0227 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4931   -0.3181   -0.3251 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4931    0.3181    0.3251 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.9451    0.1372    0.0227 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3877   -1.0956    0.2653 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1131    0.5749    0.7913 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4675    0.2303   -0.9112 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.2526   -1.0142   -1.1259 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.2526    1.0142    1.1259 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.3877    1.0956   -0.2653 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1131   -0.5749   -0.7913 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.4675   -0.2303    0.9112 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  3  4  1  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  2  8  1  0
  3  9  1  0
  4 10  1  0
  4 11  1  0
  4 12  1  0
M  END
`,benzene:`benzene
  Fluorite

 12 12  0  0  0  0  0  0  0  0999 V2000
    0.6311    1.2410    0.0845 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7612    1.1680    0.0423 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3923   -0.0730   -0.0422 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6311   -1.2410   -0.0845 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.7612   -1.1680   -0.0423 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.3923    0.0730    0.0422 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.1228    2.2079    0.1503 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3543    2.0781    0.0753 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4770   -0.1299   -0.0750 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1228   -2.2079   -0.1503 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.3543   -2.0781   -0.0753 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.4770    0.1299    0.0750 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  3  4  1  0
  4  5  2  0
  5  6  1  0
  6  1  2  0
  1  7  1  0
  2  8  1  0
  3  9  1  0
  4 10  1  0
  5 11  1  0
  6 12  1  0
M  END
`,toluene:`toluene
  Fluorite

 15 15  0  0  0  0  0  0  0  0999 V2000
   -2.2033   -0.1213   -0.2545 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7185   -0.0421   -0.0582 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0677   -1.1994   -0.1181 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.4532   -1.1216    0.0333 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.0652    0.1140    0.2353 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2927    1.2730    0.2817 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0929    1.1965    0.1305 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4457   -0.0273   -1.3175 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5960   -1.0743    0.1154 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.7133    0.6756    0.2970 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3953   -2.1697   -0.2824 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.0551   -2.0254   -0.0093 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.1438    0.1742    0.3522 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7694    2.2379    0.4330 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6822    2.1100    0.1616 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  3  4  1  0
  4  5  2  0
  5  6  1  0
  6  7  2  0
  7  2  1  0
  1  8  1  0
  1  9  1  0
  1 10  1  0
  3 11  1  0
  4 12  1  0
  5 13  1  0
  6 14  1  0
  7 15  1  0
M  END
`,phenol:`phenol
  Fluorite

 13 13  0  0  0  0  0  0  0  0999 V2000
    2.4842   -0.2147    0.0080 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.1244   -0.1120    0.0024 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.3867   -1.2860   -0.1015 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0068   -1.2270   -0.1110 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6524    0.0064   -0.0165 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9044    1.1805    0.0875 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4904    1.1237    0.0972 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.8596    0.6774    0.0850 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.8952   -2.2428   -0.1747 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5875   -2.1418   -0.1920 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.7384    0.0523   -0.0239 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4100    2.1399    0.1610 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0590    2.0442    0.1786 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  3  4  1  0
  4  5  2  0
  5  6  1  0
  6  7  2  0
  7  2  1  0
  1  8  1  0
  3  9  1  0
  4 10  1  0
  5 11  1  0
  6 12  1  0
  7 13  1  0
M  END
`,aniline:`aniline
  Fluorite

 14 14  0  0  0  0  0  0  0  0999 V2000
   -2.2206   -0.2768    0.6112 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8963   -0.0588    0.2120 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4114   -0.6351   -0.9650 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.9373   -0.5215   -1.3127 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.8231    0.1354   -0.4619 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.3623    0.6606    0.7430 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0126    0.5440    1.0856 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.8611   -0.4177   -0.1634 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5636    0.4097    1.2754 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0822   -1.1791   -1.6242 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2964   -0.9588   -2.2403 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.8734    0.2196   -0.7275 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.0541    1.1484    1.4243 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3238    0.9301    2.0438 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  3  4  1  0
  4  5  2  0
  5  6  1  0
  6  7  2  0
  7  2  1  0
  1  8  1  0
  1  9  1  0
  3 10  1  0
  4 11  1  0
  5 12  1  0
  6 13  1  0
  7 14  1  0
M  END
`,"benzoic-acid":`benzoic-acid
  Fluorite

 15 15  0  0  0  0  0  0  0  0999 V2000
    2.6911    0.9521    0.3866 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.0759   -0.2320    0.2176 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.7064   -1.2732    0.2027 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.6072   -0.1024    0.0608 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1461   -1.2691   -0.1226 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5319   -1.1924   -0.2744 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1689    0.0480   -0.2436 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4237    1.2132   -0.0613 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0372    1.1407    0.0909 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.6372    0.7122    0.4746 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3441   -2.2404   -0.1476 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1136   -2.0999   -0.4165 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.2482    0.1068   -0.3619 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9225    2.1791   -0.0376 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5303    2.0572    0.2322 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  2  4  1  0
  4  5  2  0
  5  6  1  0
  6  7  2  0
  7  8  1  0
  8  9  2  0
  9  4  1  0
  1 10  1  0
  5 11  1  0
  6 12  1  0
  7 13  1  0
  8 14  1  0
  9 15  1  0
M  END
`,pyridine:`pyridine
  Fluorite

 11 11  0  0  0  0  0  0  0  0999 V2000
    0.0908    1.1796   -0.0426 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1597    0.5706   -0.0467 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2152   -0.8132    0.0044 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1238   -1.6075    0.0580 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.0765   -0.9876    0.0606 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2335    0.3884    0.0121 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.1742    2.2618   -0.0816 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0692    1.1589   -0.0886 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1675   -1.3354    0.0034 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9378   -1.6479    0.1042 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2225    0.8322    0.0168 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  2  0
  4  5  1  0
  5  6  2  0
  6  1  1  0
  1  7  1  0
  2  8  1  0
  3  9  1  0
  5 10  1  0
  6 11  1  0
M  END
`,naphthalene:`naphthalene
  Fluorite

 18 19  0  0  0  0  0  0  0  0999 V2000
    2.4892   -0.3920   -0.2443 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.3391    0.9683    0.0091 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.0649    1.5072    0.1945 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0762    0.6911    0.1287 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3653    1.2171    0.3129 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4892    0.3920    0.2443 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3391   -0.9683   -0.0091 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0649   -1.5071   -0.1945 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0762   -0.6911   -0.1287 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.3653   -1.2171   -0.3129 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.4808   -0.8126   -0.3889 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.2134    1.6117    0.0627 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.9677    2.5723    0.3915 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5026    2.2774    0.5118 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.4808    0.8126    0.3889 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.2134   -1.6117   -0.0627 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9677   -2.5723   -0.3915 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.5026   -2.2774   -0.5118 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  2  0
  4  5  1  0
  5  6  2  0
  6  7  1  0
  7  8  2  0
  8  9  1  0
  9 10  2  0
 10  1  1  0
  9  4  1  0
  1 11  1  0
  2 12  1  0
  3 13  1  0
  5 14  1  0
  6 15  1  0
  7 16  1  0
  8 17  1  0
 10 18  1  0
M  END
`,styrene:`styrene
  Fluorite

 16 16  0  0  0  0  0  0  0  0999 V2000
    2.8759   -0.0871   -0.0533 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.7904    0.6804    0.1122 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.3844    0.2598   -0.0255 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6204    1.2161    0.1894 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9726    0.8799    0.0739 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3409   -0.4202   -0.2588 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3580   -1.3820   -0.4756 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0052   -1.0442   -0.3598 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.8309   -1.1370   -0.3156 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.8667    0.3388    0.0759 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9462    1.7252    0.3758 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3614    2.2398    0.4506 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.7354    1.6350    0.2443 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.3912   -0.6838   -0.3491 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6408   -2.3987   -0.7357 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7314   -1.8220   -0.5365 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  2  0
  4  5  1  0
  5  6  2  0
  6  7  1  0
  7  8  2  0
  8  3  1  0
  1  9  1  0
  1 10  1  0
  2 11  1  0
  4 12  1  0
  5 13  1  0
  6 14  1  0
  7 15  1  0
  8 16  1  0
M  END
`,methanol:`methanol
  Fluorite

  6  5  0  0  0  0  0  0  0  0999 V2000
   -0.3697   -0.0311   -0.0128 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.9680   -0.4131   -0.2755 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5347    0.0021    1.0670 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0434   -0.7659   -0.4596 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5621    0.9509   -0.4519 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.5420    0.2571    0.1328 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
  2  6  1  0
M  END
`,ethanol:`ethanol
  Fluorite

  9  8  0  0  0  0  0  0  0  0999 V2000
    0.9818    0.2765   -0.4075 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3665   -0.3839   -0.2143 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3856    0.5938   -0.3601 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.0475    0.7368   -1.3989 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7916   -0.4507   -0.3015 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.1276    1.0773    0.3250 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4395   -0.8227    0.7853 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5207   -1.1678   -0.9619 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2362    0.1407   -0.2310 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
  2  7  1  0
  2  8  1  0
  3  9  1  0
M  END
`,isopropanol:`isopropanol
  Fluorite

 12 11  0  0  0  0  0  0  0  0999 V2000
   -1.2460   -0.5964   -0.1586 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1027    0.4049   -0.1953 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2407   -0.2712    0.0322 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3230    1.3716    0.8268 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2045   -0.0867   -0.3051 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3015   -1.0945    0.8158 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1336   -1.3579   -0.9363 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1024    0.9249   -1.1593 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.0494    0.4673    0.0111 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2778   -0.7491    1.0174 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.4403   -1.0271   -0.7333 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.4055    2.0143    0.7845 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  2  8  1  0
  3  9  1  0
  3 10  1  0
  3 11  1  0
  4 12  1  0
M  END
`,"tert-butanol":`tert-butanol
  Fluorite

 15 14  0  0  0  0  0  0  0  0999 V2000
    1.4253   -0.1145   -0.1987 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0304    0.0404    0.2392 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8932   -1.0855   -0.3288 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5768    1.4021   -0.1845 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0849   -0.0203    1.6650 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.0525    0.6635    0.2514 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.5275   -0.0570   -1.2873 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.8348   -1.0742    0.1369 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9261   -1.0026    0.0281 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9016   -1.0742   -1.4236 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5286   -2.0639    0.0043 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0109    2.2137    0.2597 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5657    1.5213   -1.2728 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6055    1.5368    0.1690 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.2619   -0.8856    1.9420 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  2  5  1  0
  1  6  1  0
  1  7  1  0
  1  8  1  0
  3  9  1  0
  3 10  1  0
  3 11  1  0
  4 12  1  0
  4 13  1  0
  4 14  1  0
  5 15  1  0
M  END
`,"ethylene-glycol":`ethylene-glycol
  Fluorite

 10  9  0  0  0  0  0  0  0  0999 V2000
    1.2939   -0.7009    0.1838 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.5323    0.4795   -0.0774 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9094    0.0743   -0.3576 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4310   -0.6272    0.7698 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2035   -0.4108    0.3737 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5880    1.1151    0.8117 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.9659    1.0014   -0.9350 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5361    0.9503   -0.5448 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9654   -0.5982   -1.2192 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7417   -1.2835    0.9950 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  1  5  1  0
  2  6  1  0
  2  7  1  0
  3  8  1  0
  3  9  1  0
  4 10  1  0
M  END
`,glycerol:`glycerol
  Fluorite

 14 13  0  0  0  0  0  0  0  0999 V2000
    1.8363   -0.1281    1.2696 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.0077   -0.3844    0.1305 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4044    0.1132    0.4475 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3348    1.5228    0.7268 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3702   -0.1006   -0.7154 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9438    0.6494   -1.8523 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.7297   -0.4395    1.0382 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0137   -1.4589   -0.0751 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.4419    0.1574   -0.7157 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7831   -0.3768    1.3512 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.4126    1.6090    1.3539 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3724    0.2525   -0.4516 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4320   -1.1559   -0.9964 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8011    1.5558   -1.5111 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  3  5  1  0
  5  6  1  0
  1  7  1  0
  2  8  1  0
  2  9  1  0
  3 10  1  0
  4 11  1  0
  5 12  1  0
  5 13  1  0
  6 14  1  0
M  END
`,"dimethyl-ether":`dimethyl-ether
  Fluorite

  9  8  0  0  0  0  0  0  0  0999 V2000
    1.1664   -0.0488    0.1402 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0955    0.7907   -0.2700 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1569    0.1269   -0.1669 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.0442   -0.3414    1.1875 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2216   -0.9377   -0.4957 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1004    0.5106    0.0405 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3541   -0.1601    0.8705 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1767   -0.7563   -0.8127 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9402    0.8161   -0.4936 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
  3  7  1  0
  3  8  1  0
  3  9  1  0
M  END
`,"diethyl-ether":`diethyl-ether
  Fluorite

 15 14  0  0  0  0  0  0  0  0999 V2000
   -2.3122    0.0555   -0.7281 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2090    0.2361    0.2954 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0303   -0.1256   -0.3090 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.1213    0.0188    0.5971 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.3954   -0.3834   -0.1187 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.2846    0.3228   -0.3051 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1265    0.6787   -1.6092 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3506   -0.9825   -1.0746 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1708    1.2813    0.6212 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3981   -0.4046    1.1637 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.1928    1.0610    0.9272 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.9654   -0.6250    1.4697 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.5547    0.2423   -1.0032 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.2613   -0.2875    0.5422 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.3306   -1.4190   -0.4687 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  1  6  1  0
  1  7  1  0
  1  8  1  0
  2  9  1  0
  2 10  1  0
  4 11  1  0
  4 12  1  0
  5 13  1  0
  5 14  1  0
  5 15  1  0
M  END
`,tetrahydrofuran:`tetrahydrofuran
  Fluorite

 13 13  0  0  0  0  0  0  0  0999 V2000
   -0.7399   -0.6646   -0.3673 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.5661   -0.8167    0.3695 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2276    0.5193    0.1101 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.1745    1.4871   -0.0022 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0741    0.7891   -0.1120 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5819   -0.8294   -1.4397 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5209   -1.3490   -0.0263 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.1673   -1.6644    0.0307 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3746   -0.9374    1.4423 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7769    0.5124   -0.8374 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9140    0.8115    0.9098 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6744    1.2298   -0.9128 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6098    0.9122    0.8353 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  1  1  0
  1  6  1  0
  1  7  1  0
  2  8  1  0
  2  9  1  0
  3 10  1  0
  3 11  1  0
  5 12  1  0
  5 13  1  0
M  END
`,acetaldehyde:`acetaldehyde
  Fluorite

  7  6  0  0  0  0  0  0  0  0999 V2000
   -0.6374   -0.1293   -0.0223 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8281    0.1745    0.0294 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.6992   -0.6879   -0.0121 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7942   -1.2079   -0.1002 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1119    0.2422    0.8889 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0746    0.3655   -0.8926 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0908    1.2429    0.1089 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
  2  7  1  0
M  END
`,benzaldehyde:`benzaldehyde
  Fluorite

 14 14  0  0  0  0  0  0  0  0999 V2000
    2.7624   -1.5469   -0.2961 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2946   -0.4152   -0.2970 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8527   -0.1577   -0.1102 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0331   -1.2226    0.0764 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3935   -0.9676    0.2520 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8641    0.3462    0.2408 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9775    1.4083    0.0542 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.3848    1.1596   -0.1220 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.9375    0.4696   -0.4390 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3329   -2.2471    0.0853 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0857   -1.7934    0.3974 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.9251    0.5423    0.3778 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3506    2.4297    0.0465 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0648    1.9948   -0.2662 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  2  0
  4  5  1  0
  5  6  2  0
  6  7  1  0
  7  8  2  0
  8  3  1  0
  2  9  1  0
  4 10  1  0
  5 11  1  0
  6 12  1  0
  7 13  1  0
  8 14  1  0
M  END
`,acetone:`acetone
  Fluorite

 10  9  0  0  0  0  0  0  0  0999 V2000
   -1.2528    0.2611    0.1787 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0725   -0.5058   -0.3533 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2920    0.0126    0.0125 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.2160   -1.5073   -1.0529 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2238    1.2862   -0.1986 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2279    0.2601    1.2712 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1806   -0.2122   -0.1543 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.4126    1.0288   -0.3708 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.4084    0.0027    1.0990 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.0605   -0.6263   -0.4314 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  2  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  3  8  1  0
  3  9  1  0
  3 10  1  0
M  END
`,cyclohexanone:`cyclohexanone
  Fluorite

 17 17  0  0  0  0  0  0  0  0999 V2000
   -0.0737    2.5525    0.9392 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0005    1.4814    0.3388 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.3183    0.7646    0.1539 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.1635   -0.7245    0.4306 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0137   -1.3328   -0.3695 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2987   -0.6098   -0.0743 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1988    0.8819   -0.3623 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.0594    1.1947    0.8356 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6577    0.9380   -0.8731 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.9773   -0.8796    1.5008 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.0978   -1.2433    0.1888 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.2363   -1.2746   -1.4419 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0874   -2.3945   -0.1180 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1052   -1.0475   -0.6731 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5625   -0.7613    0.9800 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0907    1.0660   -1.4367 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1066    1.3888   -0.0188 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  6  7  1  0
  7  2  1  0
  3  8  1  0
  3  9  1  0
  4 10  1  0
  4 11  1  0
  5 12  1  0
  5 13  1  0
  6 14  1  0
  6 15  1  0
  7 16  1  0
  7 17  1  0
M  END
`,"formic-acid":`formic-acid
  Fluorite

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.8101   -0.5585   -0.0325 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4214   -0.0272    0.0036 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6006    1.1749    0.0560 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.4091    0.2170   -0.0067 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1972   -0.8063   -0.0204 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  1  4  1  0
  2  5  1  0
M  END
`,"acetic-acid":`acetic-acid
  Fluorite

  8  7  0  0  0  0  0  0  0  0999 V2000
   -0.9488   -0.1665    0.0179 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4545    0.3420   -0.0101 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8034    1.5097   -0.0232 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.3609   -0.6527   -0.0205 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1429   -0.7677   -0.8737 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6403    0.6808    0.0253 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1108   -0.7572    0.9229 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2238   -0.1883   -0.0386 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  2  4  1  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  4  8  1  0
M  END
`,"ethyl-acetate":`ethyl-acetate
  Fluorite

 14 13  0  0  0  0  0  0  0  0999 V2000
   -2.2107    0.6234    0.2956 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1403   -0.2421   -0.3403 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.1327    0.1748    0.1678 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.1872   -0.5286   -0.3282 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.4660   -0.0184    0.2620 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.1148   -1.4435   -1.1361 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1874    0.5264    1.3860 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0385    1.6802    0.0661 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.2045    0.3413   -0.0631 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3143   -1.2933   -0.0843 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1627   -0.1181   -1.4288 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.3057   -0.5903   -0.1432 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.4499   -0.1452    1.3474 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.6020    1.0335   -0.0011 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  4  6  2  0
  1  7  1  0
  1  8  1  0
  1  9  1  0
  2 10  1  0
  2 11  1  0
  5 12  1  0
  5 13  1  0
  5 14  1  0
M  END
`,"acetyl-chloride":`acetyl-chloride
  Fluorite

  7  6  0  0  0  0  0  0  0  0999 V2000
   -0.6394   -0.2188    0.0132 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.7251    0.4052   -0.1001 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.9561   -0.5760    0.6355 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    0.8965    1.4852   -0.6577 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6509   -1.1870   -0.4945 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3790    0.4321   -0.4621 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9085   -0.3406    1.0657 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  2  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
M  END
`,"acetic-anhydride":`acetic-anhydride
  Fluorite

 13 12  0  0  0  0  0  0  0  0999 V2000
   -2.2991    0.0447   -0.4477 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1518   -0.4420    0.3906 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3018   -1.1844    1.3481 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0009    0.0803   -0.1065 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.1592   -0.2451    0.5204 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.2939    0.4361   -0.1898 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.3249   -0.9605    1.4956 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1736   -0.2921   -1.4799 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3558    1.1353   -0.4019 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.2344   -0.3684   -0.0588 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.2364    0.1831    0.3046 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.3426    0.0928   -1.2263 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1604    1.5202   -0.1483 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  2  4  1  0
  4  5  1  0
  5  6  1  0
  5  7  2  0
  1  8  1  0
  1  9  1  0
  1 10  1  0
  6 11  1  0
  6 12  1  0
  6 13  1  0
M  END
`,acetamide:`acetamide
  Fluorite

  9  8  0  0  0  0  0  0  0  0999 V2000
   -0.9520   -0.5607   -0.0629 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.3082   -0.0064    0.5378 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.0181    0.8364   -0.2622 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.6888   -0.2790    1.6699 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7963   -0.3133    0.5860 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8584   -1.6462   -0.1520 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1425   -0.1420   -1.0550 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9035    1.1711    0.0959 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.8307    0.9401   -1.2492 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  2  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  3  8  1  0
  3  9  1  0
M  END
`,methylamine:`methylamine
  Fluorite

  7  6  0  0  0  0  0  0  0  0999 V2000
   -0.5714    0.0041    0.0600 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8061    0.2901   -0.2989 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6260   -0.8778    0.7045 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1653   -0.1813   -0.8393 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0077    0.8545    0.5914 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2097   -0.5207   -0.7662 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.3546    0.4311    0.5485 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
  2  6  1  0
  2  7  1  0
M  END
`,trimethylamine:`trimethylamine
  Fluorite

 13 12  0  0  0  0  0  0  0  0999 V2000
   -1.2049   -0.4078    0.5546 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1071   -0.2832   -0.4035 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.1415   -0.7673    0.1842 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0373    1.1060   -0.8374 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1489   -0.0841    0.1020 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0351    0.1862    1.4601 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3412   -1.4543    0.8493 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.4336   -0.1921    1.0704 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9566   -0.7132   -0.5460 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0480   -1.8204    0.4722 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.2718    1.7788   -0.0044 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.8323    1.1943   -1.5863 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8840    1.4572   -1.3154 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  3  8  1  0
  3  9  1  0
  3 10  1  0
  4 11  1  0
  4 12  1  0
  4 13  1  0
M  END
`,acetonitrile:`acetonitrile
  Fluorite

  6  5  0  0  0  0  0  0  0  0999 V2000
   -0.4862    0.0066    0.0062 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.9754   -0.0132   -0.0125 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.1355   -0.0289   -0.0273 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8936   -0.5939   -0.8126 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8684   -0.3988    0.9478 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8626    1.0282   -0.1016 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  3  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
M  END
`,nitromethane:`nitromethane
  Fluorite

  7  6  0  0  0  0  0  0  0  0999 V2000
   -0.6532   -0.0140   -0.0182 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8334    0.0194    0.0158 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.3656    1.1079    0.2635 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.4242   -1.0481   -0.1865 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9641   -0.7927   -0.7179 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0118    0.9623   -0.3516 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9941   -0.2347    0.9950 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  2  4  1  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
M  CHG  2   2   1   4  -1
M  END
`,chloromethane:`chloromethane
  Fluorite

  5  4  0  0  0  0  0  0  0  0999 V2000
   -0.1390    0.0033    0.0064 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.6256   -0.0381   -0.0745 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -0.4660   -0.4896    0.9246 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5485   -0.5190   -0.8611 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4722    1.0434    0.0046 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
M  END
`,dichloromethane:`dichloromethane
  Fluorite

  5  4  0  0  0  0  0  0  0  0999 V2000
   -1.4487    0.8663    0.0062 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -0.0015   -0.1480    0.0006 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.4665    0.8358   -0.0127 Cl  0  0  0  0  0  0  0  0  0  0  0  0
   -0.0023   -0.7737    0.8965 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0140   -0.7804   -0.8905 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  2  5  1  0
M  END
`,chloroform:`chloroform
  Fluorite

  5  4  0  0  0  0  0  0  0  0999 V2000
   -0.6660    1.5646   -0.3627 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    0.0010   -0.0054    0.1157 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0113   -1.3246   -0.4958 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    1.6660   -0.1777   -0.4647 Cl  0  0  0  0  0  0  0  0  0  0  0  0
    0.0103   -0.0569    1.2075 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  2  5  1  0
M  END
`,"tert-butyl-bromide":`tert-butyl-bromide
  Fluorite

 14 13  0  0  0  0  0  0  0  0999 V2000
   -0.7952    1.2240    0.0306 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0171   -0.0326    0.3357 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6684   -1.2794   -0.2188 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.4442    0.0924   -0.1933 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.1170   -0.2228    2.2965 Br  0  0  0  0  0  0  0  0  0  0  0  0
   -0.3282    2.1192    0.4574 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8101    1.1569    0.4396 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8833    1.3797   -1.0505 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1098   -2.1898    0.0282 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6807   -1.3960    0.1852 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7511   -1.2273   -1.3102 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.4487    0.2013   -1.2837 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9554    0.9653    0.2291 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.0444   -0.7908    0.0542 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  2  5  1  0
  1  6  1  0
  1  7  1  0
  1  8  1  0
  3  9  1  0
  3 10  1  0
  3 11  1  0
  4 12  1  0
  4 13  1  0
  4 14  1  0
M  END
`,bromoethane:`bromoethane
  Fluorite

  8  7  0  0  0  0  0  0  0  0999 V2000
   -0.7713    0.1913    0.0831 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6328   -0.3567   -0.0219 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.8572    1.0577   -0.5521 Br  0  0  0  0  0  0  0  0  0  0  0  0
   -1.4654   -0.6006    0.3814 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1133    0.5978   -0.8746 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8319    0.9923    0.8276 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7040   -1.1400   -0.7807 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.9879   -0.7418    0.9372 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
  2  7  1  0
  2  8  1  0
M  END
`,ethanethiol:`ethanethiol
  Fluorite

  9  8  0  0  0  0  0  0  0  0999 V2000
   -0.8253   -0.4413   -0.0707 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.2721    0.5737   -0.3294 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.3803    0.6996    1.1014 S   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4875   -0.5035   -0.9406 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4382   -0.1598    0.7923 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4151   -1.4417    0.1046 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.8591    0.2823   -1.2055 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1631    1.5586   -0.5235 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.8177   -0.5679    1.0714 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
  2  7  1  0
  2  8  1  0
  3  9  1  0
M  END
`,"dimethyl-sulfoxide":`dimethyl-sulfoxide
  Fluorite

 10  9  0  0  0  0  0  0  0  0999 V2000
   -1.3464   -0.0733   -0.1687 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0247    0.5733    0.8840 S   0  0  0  0  0  0  0  0  0  0  0  0
    1.3255    0.1661   -0.2491 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0925   -0.3366    2.0708 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1736   -1.1319   -0.3768 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3782    0.4925   -1.1027 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2975    0.0422    0.3563 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2005    0.7235   -1.1804 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2706    0.4515    0.2188 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.3314   -0.9074   -0.4522 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  2  0
  1  5  1  0
  1  6  1  0
  1  7  1  0
  3  8  1  0
  3  9  1  0
  3 10  1  0
M  END
`,"hydrogen-peroxide":`hydrogen-peroxide
  Fluorite

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.7320 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -0.7320 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.5423    0.7965    0.8129 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5423   -0.7965   -0.8129 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  2  4  1  0
M  END
`,"l-alanine":`l-alanine
  Fluorite

 13 12  0  0  0  0  0  0  0  0999 V2000
   -1.3749   -0.7025   -0.3183 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3646    0.2160    0.3547 C   0  0  2  0  0  0  0  0  0  0  0  0
   -0.2804    1.4883   -0.3997 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.0068   -0.4663    0.4504 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2230   -1.6461    0.6754 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.0426    0.3917    0.2978 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4956   -1.6303    0.2517 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0547   -0.9802   -1.3292 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3582   -0.2249   -0.3888 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6858    0.4434    1.3768 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0062    1.2803   -1.3605 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5151    2.0089   -0.0185 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.8328   -0.1784    0.4084 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  4  5  2  0
  4  6  1  0
  1  7  1  0
  1  8  1  0
  1  9  1  0
  2 10  1  1
  3 11  1  0
  3 12  1  0
  6 13  1  0
M  END
`,"d-alanine":`d-alanine
  Fluorite

 13 12  0  0  0  0  0  0  0  0999 V2000
   -0.7450    1.3699   -0.3314 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5342   -0.1012   -0.0014 C   0  0  1  0  0  0  0  0  0  0  0  0
   -0.5711   -0.8941   -1.2524 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.7903   -0.3031    0.7470 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2791    0.4395    1.5829 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.4124   -1.4626    0.4292 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6898    1.5245   -0.8637 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0677    1.7628   -0.9531 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7759    1.9720    0.5834 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3353   -0.4577    0.6549 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.2680   -1.8429   -1.0131 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.1571   -0.5491   -1.8787 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2125   -1.4581    0.9961 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  4  5  2  0
  4  6  1  0
  1  7  1  0
  1  8  1  0
  1  9  1  0
  2 10  1  1
  3 11  1  0
  3 12  1  0
  6 13  1  0
M  END
`,"r-2-butanol":`r-2-butanol
  Fluorite

 15 14  0  0  0  0  0  0  0  0999 V2000
    1.9992    0.2426   -0.1390 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.7243   -0.3997    0.3920 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5275    0.1265   -0.3135 C   0  0  1  0  0  0  0  0  0  0  0  0
   -1.7800   -0.5819    0.1849 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6558    1.5224   -0.0581 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.0009    1.3241    0.0287 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1114    0.0601   -1.2124 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.8727   -0.1776    0.3695 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7945   -1.4863    0.2658 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.6604   -0.1940    1.4675 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4322   -0.0123   -1.3964 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7256   -1.6599    0.0057 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9275   -0.4097    1.2568 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.6688   -0.1900   -0.3213 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4461    1.8357   -0.5301 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  3  5  1  0
  1  6  1  0
  1  7  1  0
  1  8  1  0
  2  9  1  0
  2 10  1  0
  3 11  1  6
  4 12  1  0
  4 13  1  0
  4 14  1  0
  5 15  1  0
M  END
`,"s-2-butanol":`s-2-butanol
  Fluorite

 15 14  0  0  0  0  0  0  0  0999 V2000
    1.9881    0.3018   -0.0257 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.5479    0.7298    0.2241 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4449   -0.4113   -0.0086 C   0  0  2  0  0  0  0  0  0  0  0  0
   -1.8806    0.0605    0.1782 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1798   -1.4580    0.9212 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2921   -0.4955    0.6596 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.6643    1.1495    0.1240 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1170   -0.0576   -1.0516 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.4717    1.0851    1.2590 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3081    1.5726   -0.4345 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3187   -0.8160   -1.0191 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0462    0.4176    1.2006 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1292    0.8652   -0.5204 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5798   -0.7672    0.0175 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8101   -2.1764    0.7419 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  3  5  1  0
  1  6  1  0
  1  7  1  0
  1  8  1  0
  2  9  1  0
  2 10  1  0
  3 11  1  6
  4 12  1  0
  4 13  1  0
  4 14  1  0
  5 15  1  0
M  END
`,glucose:`glucose
  Fluorite

 24 24  0  0  0  0  0  0  0  0999 V2000
   -2.5103    2.0371   -1.4197 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4199    0.7593   -0.7839 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9504    0.3332   -0.7000 C   0  0  1  0  0  0  0  0  0  0  0  0
   -0.2352    1.3732    0.0018 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.1551    1.0971    0.0845 C   0  0  1  0  0  0  0  0  0  0  0  0
    1.7816    2.1596    0.7905 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.4165   -0.2018    0.8629 C   0  0  2  0  0  0  0  0  0  0  0  0
    2.8182   -0.5052    0.9183 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.6818   -1.3538    0.1856 C   0  0  1  0  0  0  0  0  0  0  0  0
    0.8033   -2.5537    0.9654 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8017   -1.0170    0.0151 C   0  0  2  0  0  0  0  0  0  0  0  0
   -1.4365   -2.0628   -0.7215 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8918    2.6133   -0.9319 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.0155    0.0472   -1.3622 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.8596    0.8619    0.2137 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5553    0.2801   -1.7234 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6023    1.0571   -0.9163 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6363    2.9470    0.2384 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0788   -0.1035    1.9022 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.2393    0.3079    1.2646 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.1359   -1.5856   -0.7860 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7544   -2.6175    1.1893 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2786   -0.9794    1.0027 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1488   -2.8937   -0.2901 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  5  7  1  0
  7  8  1  0
  7  9  1  0
  9 10  1  0
  9 11  1  0
 11 12  1  0
 11  3  1  0
  1 13  1  0
  2 14  1  0
  2 15  1  0
  3 16  1  6
  5 17  1  6
  6 18  1  0
  7 19  1  1
  8 20  1  0
  9 21  1  6
 10 22  1  0
 11 23  1  1
 12 24  1  0
M  END
`,"1-3-butadiene":`1-3-butadiene
  Fluorite

 10  9  0  0  0  0  0  0  0  0999 V2000
   -1.4215   -0.0057    0.7142 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1095    0.1364    0.9379 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.9505    0.0711   -0.0430 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8170   -0.1435   -1.3574 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1270    0.0640    1.5363 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8335   -0.1921   -0.2708 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.2219    0.3218    1.9592 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9540    0.2152    0.3562 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6926   -0.1712   -1.9986 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1445   -0.2961   -1.8340 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  2  0
  1  5  1  0
  1  6  1  0
  2  7  1  0
  3  8  1  0
  4  9  1  0
  4 10  1  0
M  END
`,"maleic-anhydride":`maleic-anhydride
  Fluorite

  9  9  0  0  0  0  0  0  0  0999 V2000
    2.4459    0.3159    0.1291 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.2311    0.2923    0.0875 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.3945    1.3386    0.2382 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8776    0.9070    0.1259 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8874    1.5790    0.2081 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8467   -0.5273   -0.1152 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4265   -0.8984   -0.1384 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7284   -1.1289   -0.2441 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.8422   -1.8782   -0.2909 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  1  0
  4  5  2  0
  4  6  1  0
  6  7  2  0
  7  2  1  0
  6  8  1  0
  7  9  1  0
M  END
`,"tetrahydrophthalic-anhydride":`tetrahydrophthalic-anhydride
  Fluorite

 19 20  0  0  0  0  0  0  0  0999 V2000
    2.1043    2.4016    0.8318 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.6898    1.3629    0.3445 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.2233    0.7541   -0.7436 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.6148   -0.4434   -0.9438 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.8140   -1.1635   -1.9073 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.7688   -0.7651    0.2519 C   0  0  2  0  0  0  0  0  0  0  0  0
   -0.4381   -1.6456   -0.0457 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6911   -0.9071   -0.3922 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8319    0.4179   -0.2790 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7559    1.3302    0.2121 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4705    0.6195    0.7933 C   0  0  2  0  0  0  0  0  0  0  0  0
    1.4373   -1.3020    0.9399 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6582   -2.2501    0.8435 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.2116   -2.3529   -0.8519 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5289   -1.5020   -0.7525 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.7775    0.8776   -0.5622 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1778    1.9807    0.9888 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4806    1.9973   -0.6154 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.4288    0.5899    1.8876 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  1  0
  4  5  2  0
  4  6  1  0
  6  7  1  0
  7  8  1  0
  8  9  2  0
  9 10  1  0
 10 11  1  0
 11  2  1  0
 11  6  1  0
  6 12  1  1
  7 13  1  0
  7 14  1  0
  8 15  1  0
  9 16  1  0
 10 17  1  0
 10 18  1  0
 11 19  1  1
M  END
`,cyclohexene:`cyclohexene
  Fluorite

 16 16  0  0  0  0  0  0  0  0999 V2000
    1.5313    0.1214   -0.2861 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.0096   -1.1028   -0.4539 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4444   -1.4108   -0.2438 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3154   -0.1557   -0.1442 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6511    0.9152    0.7169 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.7223    1.3034    0.1629 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.5893    0.2855   -0.4751 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6528   -1.9239   -0.7604 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5429   -2.0037    0.6733 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8082   -2.0327   -1.0695 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2951   -0.4187    0.2703 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4934    0.2476   -1.1494 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2902    1.8035    0.7739 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5395    0.5376    1.7415 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5994    1.9818   -0.6898 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2755    1.8522    0.9334 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  6  1  1  0
  1  7  1  0
  2  8  1  0
  3  9  1  0
  3 10  1  0
  4 11  1  0
  4 12  1  0
  5 13  1  0
  5 14  1  0
  6 15  1  0
  6 16  1  0
M  END
`,aspirin:`aspirin
  Fluorite

 21 21  0  0  0  0  0  0  0  0999 V2000
    3.1638    1.3727   -0.0221 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.9861    0.5274   -0.4050 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.7465    0.1495   -1.5446 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.2505    0.2364    0.7386 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0803   -0.4749    0.4579 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.1193   -1.8577    0.6650 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0220   -2.6224    0.4315 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1981   -2.0061    0.0053 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2389   -0.6206   -0.1826 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0988    0.1649    0.0491 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1431    1.6412   -0.1206 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.2542    2.4359    0.1240 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3281    2.0709   -0.5958 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.8214    2.2851    0.4727 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.7146    1.6551   -0.9239 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.8291    0.8052    0.6332 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0357   -2.3367    0.9979 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9948   -3.6993    0.5796 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.0879   -2.6037   -0.1796 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.1709   -0.1640   -0.5082 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2103    3.0410   -0.6723 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  2  4  1  0
  4  5  1  0
  5  6  2  0
  6  7  1  0
  7  8  2  0
  8  9  1  0
  9 10  2  0
 10 11  1  0
 11 12  2  0
 11 13  1  0
 10  5  1  0
  1 14  1  0
  1 15  1  0
  1 16  1  0
  6 17  1  0
  7 18  1  0
  8 19  1  0
  9 20  1  0
 13 21  1  0
M  END
`,caffeine:`caffeine
  Fluorite

 24 25  0  0  0  0  0  0  0  0999 V2000
    3.2781   -0.1432    0.5833 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.9772   -0.7467    0.4442 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.6842   -2.0780    0.5802 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4008   -2.3150    0.3929 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1349   -1.0906    0.1295 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8066   -0.1069    0.1536 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.5098    1.2615   -0.0890 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.3661    2.1406   -0.0649 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8451    1.4827   -0.3527 N   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2769    2.8413   -0.6171 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8491    0.4921   -0.3866 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.0232    0.7873   -0.6297 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4561   -0.8228   -0.1350 N   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4275   -1.9011   -0.1510 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.5401    0.3408   -0.3608 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.2383    0.5867    1.3957 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.0151   -0.9155    0.8180 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.4331   -2.8246    0.8134 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0325    3.1246    0.1230 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4545    3.5597   -0.5763 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7345    2.8820   -1.6110 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4402   -2.3853    0.8306 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.4346   -1.5397   -0.3746 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1402   -2.6297   -0.9158 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  2  0
  4  5  1  0
  5  6  2  0
  6  7  1  0
  7  8  2  0
  7  9  1  0
  9 10  1  0
  9 11  1  0
 11 12  2  0
 11 13  1  0
 13 14  1  0
  6  2  1  0
 13  5  1  0
  1 15  1  0
  1 16  1  0
  1 17  1  0
  3 18  1  0
 10 19  1  0
 10 20  1  0
 10 21  1  0
 14 22  1  0
 14 23  1  0
 14 24  1  0
M  END
`,urea:`urea
  Fluorite

  8  7  0  0  0  0  0  0  0  0999 V2000
   -1.0405   -0.3249    0.2174 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0166    0.4777   -0.1438 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.0590   -0.2086   -0.5855 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0588    1.6940   -0.0781 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1781   -1.1397   -0.3632 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8896    0.1895    0.4182 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2548   -1.0697   -0.0954 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.8697    0.3818   -0.7265 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  2  0
  1  5  1  0
  1  6  1  0
  3  7  1  0
  3  8  1  0
M  END
`,ibuprofen:`ibuprofen
  Fluorite

 33 33  0  0  0  0  0  0  0  0999 V2000
    3.1034    0.7564   -1.2207 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.1982    0.3830    0.2609 C   0  0  0  0  0  0  0  0  0  0  0  0
    4.6562    0.0953    0.6275 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.3227   -0.8375    0.6065 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8400   -0.5795    0.4825 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.1066   -1.1308   -0.5740 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2640   -0.8867   -0.6911 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9321   -0.0869    0.2477 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1942    0.4645    1.3041 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.1765    0.2200    1.4204 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.4200    0.1897    0.1355 C   0  0  2  0  0  0  0  0  0  0  0  0
   -4.2502   -1.0902    0.2557 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.7615    0.9201   -1.1500 C   0  0  0  0  0  0  0  0  0  0  0  0
   -4.0871    0.4217   -2.2162 O   0  0  0  0  0  0  0  0  0  0  0  0
   -3.6589    2.2611   -1.0328 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.0875    1.0612   -1.4904 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.7675    1.5964   -1.4516 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.3886   -0.0849   -1.8615 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.8704    1.2481    0.8512 H   0  0  0  0  0  0  0  0  0  0  0  0
    5.0475   -0.7580    0.0630 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.7515   -0.1310    1.6948 H   0  0  0  0  0  0  0  0  0  0  0  0
    5.2899    0.9626    0.4137 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.6069   -1.6913   -0.0227 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.5197   -1.1552    1.6393 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5981   -1.7521   -1.3195 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8041   -1.3253   -1.5287 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6795    1.0932    2.0477 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7249    0.6598    2.2505 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.7360    0.8406    0.9623 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.0463   -1.6020    1.2027 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.0422   -1.7952   -0.5570 H   0  0  0  0  0  0  0  0  0  0  0  0
   -5.3208   -0.8597    0.2180 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.8594    2.5925   -1.9329 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  2  4  1  0
  4  5  1  0
  5  6  1  0
  6  7  2  0
  7  8  1  0
  8  9  2  0
  9 10  1  0
  8 11  1  0
 11 12  1  0
 11 13  1  0
 13 14  2  0
 13 15  1  0
 10  5  2  0
  1 16  1  0
  1 17  1  0
  1 18  1  0
  2 19  1  0
  3 20  1  0
  3 21  1  0
  3 22  1  0
  4 23  1  0
  4 24  1  0
  6 25  1  0
  7 26  1  0
  9 27  1  0
 10 28  1  0
 11 29  1  1
 12 30  1  0
 12 31  1  0
 12 32  1  0
 15 33  1  0
M  END
`,glycine:`glycine
  Fluorite

 10  9  0  0  0  0  0  0  0  0999 V2000
   -1.5557    0.6176    0.1138 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5970   -0.5007    0.0332 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8339    0.0104   -0.0561 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.1936    1.1777   -0.0638 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.7367   -0.9870   -0.1313 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4032    1.2244   -0.6949 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2947    1.2015    0.9115 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6966   -1.1220    0.9278 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8171   -1.0966   -0.8571 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.6000   -0.5254   -0.1830 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  2  0
  3  5  1  0
  1  6  1  0
  1  7  1  0
  2  8  1  0
  2  9  1  0
  5 10  1  0
M  END
`,"l-serine":`l-serine
  Fluorite

 14 13  0  0  0  0  0  0  0  0999 V2000
   -0.5016    1.0733   -0.8628 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.2326    0.2173    0.3343 C   0  0  1  0  0  0  0  0  0  0  0  0
   -0.8683   -1.1595    0.1209 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2307   -1.0073   -0.2863 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.2633    0.0718    0.6039 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.8084   -0.8206    1.2320 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.9980    1.0882    0.0960 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0294    0.6523   -1.6664 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0097    1.9495   -0.7137 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6906    0.7142    1.1963 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3452   -1.7266   -0.6573 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8494   -1.7522    1.0410 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2478   -0.1775   -0.8082 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.9162    0.8772    0.3703 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  2  5  1  0
  5  6  2  0
  5  7  1  0
  1  8  1  0
  1  9  1  0
  2 10  1  1
  3 11  1  0
  3 12  1  0
  4 13  1  0
  7 14  1  0
M  END
`,"l-cysteine":`l-cysteine
  Fluorite

 14 13  0  0  0  0  0  0  0  0999 V2000
    0.0789    1.2996   -0.5084 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0120   -0.1689   -0.2658 C   0  0  1  0  0  0  0  0  0  0  0  0
    1.2010   -0.6976    0.5127 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.7678   -0.4109   -0.3752 S   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2923   -0.5103    0.5064 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4841   -1.4881    1.2102 O   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2855    0.3890    0.3148 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.1144    1.7780    0.3930 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8185    1.5886   -0.9106 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0889   -0.6707   -1.2377 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.1105   -1.7742    0.6929 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2704   -0.2113    1.4926 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.4745    0.8489   -0.7427 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.0363    0.0279    0.8331 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  2  5  1  0
  5  6  2  0
  5  7  1  0
  1  8  1  0
  1  9  1  0
  2 10  1  6
  3 11  1  0
  3 12  1  0
  4 13  1  0
  7 14  1  0
M  END
`,"l-phenylalanine":`l-phenylalanine
  Fluorite

 23 23  0  0  0  0  0  0  0  0999 V2000
    1.6192   -1.4745    1.0193 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.9574   -0.6228   -0.1531 C   0  0  1  0  0  0  0  0  0  0  0  0
    0.8955   -0.6937   -1.2659 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4965   -0.2530   -0.8654 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4129   -1.1796   -0.3481 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.6920   -0.7740    0.0352 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.0695    0.5605   -0.0971 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1692    1.4897   -0.6146 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8892    1.0858   -0.9981 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.2336    0.8283    0.2632 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.3731    1.7852   -0.4826 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.3743    0.9904    1.5995 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2926   -1.2455    1.7562 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7300   -1.1386    1.3976 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.9060   -1.0024   -0.5517 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.8406   -1.7226   -1.6471 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2194   -0.0881   -2.1231 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1314   -2.2255   -0.2389 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.3942   -1.5009    0.4350 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.0664    0.8758    0.1990 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4642    2.5301   -0.7236 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.2024    1.8252   -1.4063 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.5460    1.9502    1.7009 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  2  0
  5  6  1  0
  6  7  2  0
  7  8  1  0
  8  9  2  0
  2 10  1  0
 10 11  2  0
 10 12  1  0
  9  4  1  0
  1 13  1  0
  1 14  1  0
  2 15  1  6
  3 16  1  0
  3 17  1  0
  5 18  1  0
  6 19  1  0
  7 20  1  0
  8 21  1  0
  9 22  1  0
 12 23  1  0
M  END
`,adenine:`adenine
  Fluorite

 15 16  0  0  0  0  0  0  0  0999 V2000
   -2.2518   -1.2624   -0.1169 N   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3165   -0.2376   -0.0478 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7657    1.0319    0.0886 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8571    2.0317    0.1496 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4891    1.9464    0.1081 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.8741    0.6681   -0.0108 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.1526    0.1968   -0.0767 N   0  0  0  0  0  0  0  0  0  0  0  0
    2.0849   -1.1665   -0.1811 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.8410   -1.5987   -0.1877 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.0706   -0.4557   -0.0910 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8721   -2.1704    0.1264 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.1386   -0.9964    0.2896 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2663    3.0335    0.2466 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.9856    0.7649   -0.0489 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.9703   -1.7854   -0.2479 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  2  0
  4  5  1  0
  5  6  2  0
  6  7  1  0
  7  8  1  0
  8  9  2  0
  9 10  1  0
 10  2  2  0
 10  6  1  0
  1 11  1  0
  1 12  1  0
  4 13  1  0
  7 14  1  0
  8 15  1  0
M  END
`,guanine:`guanine
  Fluorite

 16 17  0  0  0  0  0  0  0  0999 V2000
    2.7467    0.6888   -0.6084 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.4900    0.2854   -0.2926 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4597    0.9523   -0.7407 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7200    0.4303   -0.3377 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9547    0.9124   -0.6502 N   0  0  0  0  0  0  0  0  0  0  0  0
   -2.8722    0.0933   -0.0427 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2961   -0.8798    0.6349 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9520   -0.6725    0.4499 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.1985   -1.4054    0.9308 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.1707   -2.4177    1.6237 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.3939   -0.8329    0.5131 N   0  0  0  0  0  0  0  0  0  0  0  0
    2.7507    1.6173   -1.0205 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.4460    0.5866    0.1153 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1463    1.7198   -1.2244 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.9382    0.2563   -0.1319 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2232   -1.3342    0.7816 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  6  7  2  0
  7  8  1  0
  8  9  1  0
  9 10  2  0
  9 11  1  0
 11  2  1  0
  8  4  2  0
  1 12  1  0
  1 13  1  0
  5 14  1  0
  6 15  1  0
 11 16  1  0
M  END
`,cytosine:`cytosine
  Fluorite

 13 13  0  0  0  0  0  0  0  0999 V2000
   -2.2568   -0.4396    0.0581 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9048   -0.2562   -0.0419 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3635    1.1128   -0.2158 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.9623    1.1993   -0.3101 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.7213    0.0708   -0.2474 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.2000   -1.1909   -0.0826 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.9673   -2.1484   -0.0370 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1624   -1.3196    0.0167 N   0  0  0  0  0  0  0  0  0  0  0  0
   -2.8417    0.1767   -0.4918 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5092   -1.4185   -0.0457 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0269    1.9640   -0.2451 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.4845    2.1416   -0.4326 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.7299    0.1079   -0.3113 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  2  0
  4  5  1  0
  5  6  1  0
  6  7  2  0
  6  8  1  0
  8  2  2  0
  1  9  1  0
  1 10  1  0
  3 11  1  0
  4 12  1  0
  5 13  1  0
M  END
`,thymine:`thymine
  Fluorite

 15 15  0  0  0  0  0  0  0  0999 V2000
    2.2170    0.0707   -0.1927 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.7308    0.0849   -0.0559 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0033    1.1859    0.1476 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3633    1.1230    0.2634 N   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0788   -0.0398    0.1839 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.3000   -0.0595    0.2925 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3429   -1.1703   -0.0234 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.0175   -1.2174   -0.1528 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6178   -2.2707   -0.3382 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.6414    1.0766   -0.1063 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.5091   -0.3307   -1.1685 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.6688   -0.5490    0.5887 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.4389    2.1740    0.2302 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9083    1.9639    0.4174 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8449   -2.0414   -0.0860 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  2  0
  3  4  1  0
  4  5  1  0
  5  6  2  0
  5  7  1  0
  7  8  1  0
  8  9  2  0
  8  2  1  0
  1 10  1  0
  1 11  1  0
  1 12  1  0
  3 13  1  0
  4 14  1  0
  7 15  1  0
M  END
`,uracil:`uracil
  Fluorite

 12 12  0  0  0  0  0  0  0  0999 V2000
   -1.9195   -1.7972    0.1130 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0216   -0.9651    0.0604 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3271    0.4793    0.0179 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3146    1.3475   -0.0389 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.9809    0.9132   -0.0576 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.3388   -0.4083   -0.0207 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.5122   -0.7637   -0.0389 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.3035   -1.2982    0.0374 N   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3675    0.7740    0.0348 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4717    2.4207   -0.0723 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7479    1.5750   -0.1007 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5386   -2.2773    0.0655 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  2  0
  4  5  1  0
  5  6  1  0
  6  7  2  0
  6  8  1  0
  8  2  1  0
  3  9  1  0
  4 10  1  0
  5 11  1  0
  8 12  1  0
M  END
`,ribose:`ribose
  Fluorite

 20 20  0  0  0  0  0  0  0  0999 V2000
    2.6865    0.4590   -1.6167 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.7840   -0.5020   -1.0703 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.1496    0.0510    0.2078 C   0  0  1  0  0  0  0  0  0  0  0  0
    0.4138    1.2528   -0.1654 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9623    1.0240    0.1316 C   0  0  1  0  0  0  0  0  0  0  0  0
   -1.7729    1.5680   -0.8921 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1525   -0.4911    0.1886 C   0  0  2  0  0  0  0  0  0  0  0  0
   -2.2830   -0.8976    0.9577 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.1484   -0.9196    0.8335 C   0  0  2  0  0  0  0  0  0  0  0  0
    0.0648   -0.7053    2.2496 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2141    1.3141   -1.5863 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0305   -0.7084   -1.8370 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.3440   -1.4197   -0.8687 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9265    0.3631    0.9143 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2229    1.5053    1.0815 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6342    2.5289   -0.8312 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2482   -0.9126   -0.8191 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.0580   -0.4904    0.5244 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3891   -1.9750    0.6785 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8174   -1.0445    2.5088 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  5  7  1  0
  7  8  1  0
  7  9  1  0
  9 10  1  0
  9  3  1  0
  1 11  1  0
  2 12  1  0
  2 13  1  0
  3 14  1  1
  5 15  1  1
  6 16  1  0
  7 17  1  6
  8 18  1  0
  9 19  1  1
 10 20  1  0
M  END
`,atp:`atp
  Fluorite

 47 49  0  0  0  0  0  0  0  0999 V2000
   -0.2235   -4.3902    0.5107 N   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0023   -3.2412    0.7171 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7117   -3.1548    1.8599 N   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4430   -2.0370    2.0732 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5873   -0.9582    1.2708 N   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8684   -1.1104    0.1433 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0725   -2.1877   -0.2050 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4818   -1.9933   -1.4338 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9036   -0.8053   -1.8200 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7270   -0.2243   -0.8919 N   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3230    1.1006   -0.9347 C   0  0  2  0  0  0  0  0  0  0  0  0
   -1.9331    1.7739   -2.1533 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4117    3.0806   -1.8039 C   0  0  2  0  0  0  0  0  0  0  0  0
    0.1085    3.0765   -2.0036 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.7089    2.0004   -1.2990 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.2968    2.0366   -1.0782 P   0  0  0  0  0  0  0  0  0  0  0  0
    2.7894    3.1102   -0.1690 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.8600    2.2191   -2.5702 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.7111    0.5458   -0.7429 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.3805   -0.1636    0.6388 P   0  0  0  0  0  0  0  0  0  0  0  0
    1.0250    0.1246    1.1917 O   0  0  0  0  0  0  0  0  0  0  0  0
    3.5541    0.3432    1.6022 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.7208   -1.6955    0.3924 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.9349   -2.7246    1.5735 P   0  0  0  0  0  0  0  0  0  0  0  0
    2.4281   -2.3422    2.9196 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.4067   -4.1164    1.0045 O   0  0  0  0  0  0  0  0  0  0  0  0
    4.5112   -2.9926    1.5581 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8472    3.3523   -0.3679 C   0  0  1  0  0  0  0  0  0  0  0  0
   -3.1711    3.9099   -0.3622 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8929    1.9724    0.2515 C   0  0  1  0  0  0  0  0  0  0  0  0
   -2.8146    1.9470    1.3479 O   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6604   -5.1540    1.0265 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1455   -4.5655   -0.4946 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.9863   -2.0044    3.0142 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6360   -0.3150   -2.7486 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.4091    0.9525   -0.9644 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8593    3.8067   -2.4917 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3284    2.9339   -3.0669 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5400    4.0294   -1.6794 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.8017    2.4718   -2.5548 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.2988    0.2675    2.5440 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.4203   -4.1589    0.9739 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.7582   -3.6371    2.2448 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1999    4.0508    0.1699 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.5465    3.6580    0.5088 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9052    1.7009    0.6318 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.8205    1.0176    1.6667 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  2  0
  4  5  1  0
  5  6  2  0
  6  7  1  0
  7  8  1  0
  8  9  2  0
  9 10  1  0
 10 11  1  0
 11 12  1  0
 12 13  1  0
 13 14  1  0
 14 15  1  0
 15 16  1  0
 16 17  2  0
 16 18  1  0
 16 19  1  0
 19 20  1  0
 20 21  2  0
 20 22  1  0
 20 23  1  0
 23 24  1  0
 24 25  2  0
 24 26  1  0
 24 27  1  0
 13 28  1  0
 28 29  1  0
 28 30  1  0
 30 31  1  0
  7  2  2  0
 30 11  1  0
 10  6  1  0
  1 32  1  0
  1 33  1  0
  4 34  1  0
  9 35  1  0
 11 36  1  6
 13 37  1  6
 14 38  1  0
 14 39  1  0
 18 40  1  0
 22 41  1  0
 26 42  1  0
 27 43  1  0
 28 44  1  1
 29 45  1  0
 30 46  1  1
 31 47  1  0
M  END
`,glycylglycine:`glycylglycine
  Fluorite

 17 16  0  0  0  0  0  0  0  0999 V2000
   -1.8551    0.6250   -1.1943 N   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0369   -0.5599   -0.3264 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7139   -0.9446    0.3445 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6583   -1.5079    1.4324 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.3918   -0.6224   -0.4123 N   0  0  0  0  0  0  0  0  0  0  0  0
    1.7269   -0.6748    0.1522 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.1427    0.6213    0.8360 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.1916    0.8037    1.4360 O   0  0  0  0  0  0  0  0  0  0  0  0
    1.2673    1.6414    0.6942 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6309    1.4216   -0.5931 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.7572    0.8489   -1.6158 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.7745   -0.3326    0.4491 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3824   -1.4091   -0.9228 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.1949    0.0623   -1.1401 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7887   -1.4884    0.8805 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.4157   -0.8562   -0.6775 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6895    2.3715    1.1941 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  2  0
  3  5  1  0
  5  6  1  0
  6  7  1  0
  7  8  2  0
  7  9  1  0
  1 10  1  0
  1 11  1  0
  2 12  1  0
  2 13  1  0
  5 14  1  0
  6 15  1  0
  6 16  1  0
  9 17  1  0
M  END
`,"gly-ala-ser":`gly-ala-ser
  Fluorite

 31 30  0  0  0  0  0  0  0  0999 V2000
   -2.0808    0.6717   -2.7554 N   0  0  0  0  0  0  0  0  0  0  0  0
   -2.6864    1.1160   -1.4823 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0550    0.3733   -0.3005 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9609    0.8550    0.8248 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6124   -0.8899   -0.6209 N   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8652   -1.7159    0.3173 C   0  0  1  0  0  0  0  0  0  0  0  0
   -0.9554   -3.1813   -0.0843 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.5991   -1.2332    0.3378 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.5131   -1.7875   -0.2689 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.7955   -0.0654    1.0337 N   0  0  0  0  0  0  0  0  0  0  0  0
    2.0963    0.6029    1.1576 C   0  0  1  0  0  0  0  0  0  0  0  0
    2.5559    1.2116   -0.1755 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.1402    0.2393   -1.0447 O   0  0  0  0  0  0  0  0  0  0  0  0
    2.0402    1.7050    2.2158 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.9564    2.4401    2.5482 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.8291    1.8342    2.8032 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1223    1.0253   -2.7978 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5704    1.1378   -3.5209 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5257    2.1908   -1.3559 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.7598    0.9050   -1.4862 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.5145   -1.0516   -1.6230 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2863   -1.5874    1.3217 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5637   -3.3464   -1.0946 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.3805   -3.8103    0.6035 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.9960   -3.5229   -0.0739 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0192    0.4197    1.4209 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.8076   -0.1573    1.5009 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7174    1.6770   -0.7057 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.3165    1.9836   -0.0210 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.6417   -0.6007   -0.9364 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.9454    2.5616    3.4507 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  2  0
  3  5  1  0
  5  6  1  0
  6  7  1  0
  6  8  1  0
  8  9  2  0
  8 10  1  0
 10 11  1  0
 11 12  1  0
 12 13  1  0
 11 14  1  0
 14 15  2  0
 14 16  1  0
  1 17  1  0
  1 18  1  0
  2 19  1  0
  2 20  1  0
  5 21  1  0
  6 22  1  1
  7 23  1  0
  7 24  1  0
  7 25  1  0
 10 26  1  0
 11 27  1  1
 12 28  1  0
 12 29  1  0
 13 30  1  0
 16 31  1  0
M  END
`,"palmitic-acid":`palmitic-acid
  Fluorite

 50 49  0  0  0  0  0  0  0  0999 V2000
   -8.9853    1.4691    2.8828 C   0  0  0  0  0  0  0  0  0  0  0  0
   -8.0178    1.1054    1.7677 C   0  0  0  0  0  0  0  0  0  0  0  0
   -6.5708    1.1049    2.2599 C   0  0  0  0  0  0  0  0  0  0  0  0
   -5.6008    0.7386    1.1353 C   0  0  0  0  0  0  0  0  0  0  0  0
   -4.1526    0.7381    1.6277 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.1828    0.3718    0.5031 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.7346    0.3712    0.9954 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7647    0.0049   -0.1292 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6834    0.0044    0.3632 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.6533   -0.3619   -0.7614 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.1014   -0.3624   -0.2690 C   0  0  0  0  0  0  0  0  0  0  0  0
    4.0713   -0.7287   -1.3936 C   0  0  0  0  0  0  0  0  0  0  0  0
    5.5195   -0.7293   -0.9013 C   0  0  0  0  0  0  0  0  0  0  0  0
    6.4891   -1.0955   -2.0254 C   0  0  0  0  0  0  0  0  0  0  0  0
    7.9353   -1.0961   -1.5343 C   0  0  0  0  0  0  0  0  0  0  0  0
    8.8965   -1.4556   -2.6347 C   0  0  0  0  0  0  0  0  0  0  0  0
    8.6345   -1.7248   -3.7939 O   0  0  0  0  0  0  0  0  0  0  0  0
   10.1736   -1.4568   -2.2035 O   0  0  0  0  0  0  0  0  0  0  0  0
  -10.0139    1.4634    2.5089 H   0  0  0  0  0  0  0  0  0  0  0  0
   -8.9198    0.7529    3.7081 H   0  0  0  0  0  0  0  0  0  0  0  0
   -8.7725    2.4681    3.2766 H   0  0  0  0  0  0  0  0  0  0  0  0
   -8.2780    0.1157    1.3746 H   0  0  0  0  0  0  0  0  0  0  0  0
   -8.1314    1.8214    0.9455 H   0  0  0  0  0  0  0  0  0  0  0  0
   -6.3170    2.0958    2.6558 H   0  0  0  0  0  0  0  0  0  0  0  0
   -6.4635    0.3902    3.0850 H   0  0  0  0  0  0  0  0  0  0  0  0
   -5.7081    1.4535    0.3104 H   0  0  0  0  0  0  0  0  0  0  0  0
   -5.8546   -0.2524    0.7396 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.8988    1.7290    2.0234 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.0454    0.0232    2.4526 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.4366   -0.6192    0.1073 H   0  0  0  0  0  0  0  0  0  0  0  0
   -3.2900    1.0866   -0.3219 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4808    1.3622    1.3912 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6274   -0.3436    1.8204 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8720    0.7198   -0.9541 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.0185   -0.9860   -0.5249 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.9372    0.9953    0.7589 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.7907   -0.7105    1.1881 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.3995   -1.3529   -1.1571 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.5461    0.3529   -1.5863 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.2087   -1.0773    0.5559 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.3552    0.6285    0.1267 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.8175   -1.7197   -1.7893 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.9641   -0.0139   -2.2185 H   0  0  0  0  0  0  0  0  0  0  0  0
    5.7733    0.2617   -0.5056 H   0  0  0  0  0  0  0  0  0  0  0  0
    5.6267   -1.4442   -0.0764 H   0  0  0  0  0  0  0  0  0  0  0  0
    6.3810   -0.3839   -2.8537 H   0  0  0  0  0  0  0  0  0  0  0  0
    6.2348   -2.0849   -2.4257 H   0  0  0  0  0  0  0  0  0  0  0  0
    8.2010   -0.1015   -1.1596 H   0  0  0  0  0  0  0  0  0  0  0  0
    8.0528   -1.8260   -0.7257 H   0  0  0  0  0  0  0  0  0  0  0  0
   10.6913   -1.7015   -2.9991 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  6  7  1  0
  7  8  1  0
  8  9  1  0
  9 10  1  0
 10 11  1  0
 11 12  1  0
 12 13  1  0
 13 14  1  0
 14 15  1  0
 15 16  1  0
 16 17  2  0
 16 18  1  0
  1 19  1  0
  1 20  1  0
  1 21  1  0
  2 22  1  0
  2 23  1  0
  3 24  1  0
  3 25  1  0
  4 26  1  0
  4 27  1  0
  5 28  1  0
  5 29  1  0
  6 30  1  0
  6 31  1  0
  7 32  1  0
  7 33  1  0
  8 34  1  0
  8 35  1  0
  9 36  1  0
  9 37  1  0
 10 38  1  0
 10 39  1  0
 11 40  1  0
 11 41  1  0
 12 42  1  0
 12 43  1  0
 13 44  1  0
 13 45  1  0
 14 46  1  0
 14 47  1  0
 15 48  1  0
 15 49  1  0
 18 50  1  0
M  END
`,cholesterol:`cholesterol
  Fluorite

 74 77  0  0  0  0  0  0  0  0999 V2000
    2.8089    2.4346    0.9053 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.8316    1.0330    1.5228 C   0  0  2  0  0  0  0  0  0  0  0  0
    4.2612    0.4377    1.4236 C   0  0  0  0  0  0  0  0  0  0  0  0
    4.7616    0.1710   -0.0023 C   0  0  0  0  0  0  0  0  0  0  0  0
    6.1955   -0.3735    0.0157 C   0  0  0  0  0  0  0  0  0  0  0  0
    6.7988   -0.6877   -1.3668 C   0  0  0  0  0  0  0  0  0  0  0  0
    6.9192    0.5563   -2.2470 C   0  0  0  0  0  0  0  0  0  0  0  0
    6.0333   -1.7892   -2.1002 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.7422    0.0978    0.9309 C   0  0  1  0  0  0  0  0  0  0  0  0
    1.7821   -1.3221    1.5668 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.3504   -1.8729    1.5347 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4145   -0.8573    0.6996 C   0  0  2  0  0  0  0  0  0  0  0  0
    0.2390    0.4978    1.0640 C   0  0  2  0  0  0  0  0  0  0  0  0
   -0.2779    1.5175    0.0334 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.8143    1.6050    0.0295 C   0  0  0  0  0  0  0  0  0  0  0  0
   -2.5223    0.2377   -0.1487 C   0  0  1  0  0  0  0  0  0  0  0  0
   -1.9449   -0.8547    0.7937 C   0  0  1  0  0  0  0  0  0  0  0  0
   -2.5160   -2.2315    0.4191 C   0  0  0  0  0  0  0  0  0  0  0  0
   -3.9832   -2.2135    0.1257 C   0  0  0  0  0  0  0  0  0  0  0  0
   -4.7102   -1.0997   -0.0752 C   0  0  0  0  0  0  0  0  0  0  0  0
   -4.0995    0.3104   -0.0584 C   0  0  2  0  0  0  0  0  0  0  0  0
   -4.6229    1.1083   -1.2903 C   0  0  0  0  0  0  0  0  0  0  0  0
   -6.1362    1.0380   -1.4918 C   0  0  0  0  0  0  0  0  0  0  0  0
   -6.6170   -0.4064   -1.5778 C   0  0  1  0  0  0  0  0  0  0  0  0
   -6.1973   -1.1983   -0.3385 C   0  0  0  0  0  0  0  0  0  0  0  0
   -8.0380   -0.4014   -1.6980 O   0  0  0  0  0  0  0  0  0  0  0  0
   -4.5580    1.0147    1.2411 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0828    0.9772    2.4995 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.9520    3.0088    1.2658 H   0  0  0  0  0  0  0  0  0  0  0  0
    3.7017    3.0040    1.1863 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.7623    2.3949   -0.1875 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.6379    1.1537    2.5968 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.3104   -0.4935    2.0006 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.9581    1.1263    1.9199 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.7271    1.0977   -0.5829 H   0  0  0  0  0  0  0  0  0  0  0  0
    4.1043   -0.5521   -0.4934 H   0  0  0  0  0  0  0  0  0  0  0  0
    6.8452    0.3513    0.5233 H   0  0  0  0  0  0  0  0  0  0  0  0
    6.2219   -1.2871    0.6237 H   0  0  0  0  0  0  0  0  0  0  0  0
    7.8163   -1.0610   -1.1895 H   0  0  0  0  0  0  0  0  0  0  0  0
    7.4524    1.3556   -1.7219 H   0  0  0  0  0  0  0  0  0  0  0  0
    5.9390    0.9386   -2.5490 H   0  0  0  0  0  0  0  0  0  0  0  0
    7.4789    0.3266   -3.1602 H   0  0  0  0  0  0  0  0  0  0  0  0
    6.5682   -2.0874   -3.0085 H   0  0  0  0  0  0  0  0  0  0  0  0
    5.9279   -2.6777   -1.4691 H   0  0  0  0  0  0  0  0  0  0  0  0
    5.0332   -1.4607   -2.4000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.9507   -0.0193   -0.1423 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.4603   -1.9728    1.0036 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.1362   -1.2970    2.6037 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3198   -2.8748    1.0944 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.0549   -1.9458    2.5501 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.1671   -1.0816   -0.3521 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0617    1.2416   -0.9733 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.1193    2.5172    0.2292 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1314    2.0849    0.9598 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.1104    2.2821   -0.7798 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2756   -0.0874   -1.1727 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.2427   -0.6424    1.8268 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3318   -2.9317    1.2428 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0025   -2.6363   -0.4620 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.4630   -3.1896    0.0855 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.3380    2.1641   -1.2096 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.1446    0.7286   -2.2035 H   0  0  0  0  0  0  0  0  0  0  0  0
   -6.6588    1.5640   -0.6833 H   0  0  0  0  0  0  0  0  0  0  0  0
   -6.4125    1.5712   -2.4099 H   0  0  0  0  0  0  0  0  0  0  0  0
   -6.2080   -0.8751   -2.4813 H   0  0  0  0  0  0  0  0  0  0  0  0
   -6.7519   -0.8397    0.5378 H   0  0  0  0  0  0  0  0  0  0  0  0
   -6.5141   -2.2419   -0.4639 H   0  0  0  0  0  0  0  0  0  0  0  0
   -8.3249   -1.3260   -1.7906 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.2813    2.0739    1.2463 H   0  0  0  0  0  0  0  0  0  0  0  0
   -5.6452    0.9851    1.3697 H   0  0  0  0  0  0  0  0  0  0  0  0
   -4.1229    0.5489    2.1313 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3456    1.9679    2.6847 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.3186    0.3043    3.2638 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1564    1.0611    2.6872 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  6  7  1  0
  6  8  1  0
  2  9  1  0
  9 10  1  0
 10 11  1  0
 11 12  1  0
 12 13  1  0
 13 14  1  0
 14 15  1  0
 15 16  1  0
 16 17  1  0
 17 18  1  0
 18 19  1  0
 19 20  2  0
 20 21  1  0
 21 22  1  0
 22 23  1  0
 23 24  1  0
 24 25  1  0
 24 26  1  0
 21 27  1  1
 13 28  1  1
 13  9  1  0
 17 12  1  0
 21 16  1  0
 25 20  1  0
  1 29  1  0
  1 30  1  0
  1 31  1  0
  2 32  1  1
  3 33  1  0
  3 34  1  0
  4 35  1  0
  4 36  1  0
  5 37  1  0
  5 38  1  0
  6 39  1  0
  7 40  1  0
  7 41  1  0
  7 42  1  0
  8 43  1  0
  8 44  1  0
  8 45  1  0
  9 46  1  6
 10 47  1  0
 10 48  1  0
 11 49  1  0
 11 50  1  0
 12 51  1  6
 14 52  1  0
 14 53  1  0
 15 54  1  0
 15 55  1  0
 16 56  1  6
 17 57  1  1
 18 58  1  0
 18 59  1  0
 19 60  1  0
 22 61  1  0
 22 62  1  0
 23 63  1  0
 23 64  1  0
 24 65  1  6
 25 66  1  0
 25 67  1  0
 26 68  1  0
 27 69  1  0
 27 70  1  0
 27 71  1  0
 28 72  1  0
 28 73  1  0
 28 74  1  0
M  END
`,"cyclohexane-boat":`cyclohexane-boat
  Fluorite

 18 18  0  0  0  0  0  0  0  0999 V2000
   -1.3704   -0.1831   -0.3193 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.4072   -1.3651   -0.4179 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.0603   -0.9173   -0.4881 C   0  0  0  0  0  0  0  0  0  0  0  0
    1.2058    0.6030   -0.4425 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.4860    1.1639    0.7829 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.9814    0.7162    0.8531 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3803    0.3863   -1.2562 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.3908   -0.5551   -0.1712 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6531   -1.9635   -1.3028 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.5415   -2.0254    0.4479 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.6147   -1.3675    0.3447 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.5194   -1.3006   -1.4068 H   0  0  0  0  0  0  0  0  0  0  0  0
    2.2687    0.8666   -0.3941 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.8149    1.0561   -1.3612 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.5373    2.2589    0.7669 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.0044    0.8443    1.6954 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.6352    1.5960    0.8708 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.1517    0.1864    1.7985 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  3  4  1  0
  4  5  1  0
  5  6  1  0
  6  1  1  0
  1  7  1  0
  1  8  1  0
  2  9  1  0
  2 10  1  0
  3 11  1  0
  3 12  1  0
  4 13  1  0
  4 14  1  0
  5 15  1  0
  5 16  1  0
  6 17  1  0
  6 18  1  0
M  END
`}})))()}function te(e){let t=e.split(/\r?\n/),n=t[3];if(!n||!/V2000/.test(n))throw Error(`Not a V2000 MOL block`);let r=parseInt(n.slice(0,3),10),i=parseInt(n.slice(3,6),10);if(!Number.isFinite(r)||!Number.isFinite(i))throw Error(`Bad counts line`);let a=[];for(let e=0;e<r;e++){let n=t[4+e];if(n===void 0)throw Error(`Truncated atom block`);let r=parseFloat(n.slice(0,10)),i=parseFloat(n.slice(10,20)),o=parseFloat(n.slice(20,30)),s=n.slice(31,34).trim(),c=parseInt(n.slice(36,39),10)||0;if(![r,i,o].every(Number.isFinite)||!s)throw Error(`Bad atom line ${e+1}`);a.push({el:s,x:r,y:i,z:o,charge:se[c]??0})}let o=[];for(let e=0;e<i;e++){let n=t[4+r+e];if(n===void 0)throw Error(`Truncated bond block`);let i=parseInt(n.slice(0,3),10)-1,a=parseInt(n.slice(3,6),10)-1,s=parseInt(n.slice(6,9),10);if(!(i>=0&&i<r&&a>=0&&a<r&&s>=1))throw Error(`Bad bond line ${e+1}`);o.push({a:i,b:a,order:s})}let s=!1;for(let e of t.slice(4+r+i)){if(e.startsWith(`M  CHG`)){s||=(a.forEach(e=>e.charge=0),!0);let t=e.slice(6).trim().split(/\s+/).map(Number);for(let e=1;e+1<t.length;e+=2)a[t[e]-1].charge=t[e+1]}if(e.startsWith(`M  END`))break}return{atoms:a,bonds:o,charge:a.reduce((e,t)=>e+t.charge,0)}}function ne(e,t){return Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)}function re(e,t,n){let r=[e.x-t.x,e.y-t.y,e.z-t.z],i=[n.x-t.x,n.y-t.y,n.z-t.z],a=(r[0]*i[0]+r[1]*i[1]+r[2]*i[2])/(Math.hypot(...r)*Math.hypot(...i));return Math.acos(Math.max(-1,Math.min(1,a)))*180/Math.PI}function ie(e){let t=e.atoms.map(()=>[]);for(let n of e.bonds)t[n.a].push(n.b),t[n.b].push(n.a);return t}function ae(e,t=6){let n=ie(e),r=new Map;e.atoms.forEach((t,i)=>{let a=n[i];for(let n=0;n<a.length;n++)for(let i=n+1;i<a.length;i++){let[o,s]=[e.atoms[a[n]].el,e.atoms[a[i]].el].sort(),c=`${o}–${t.el}–${s}`,l=r.get(c)??[];l.push(re(e.atoms[a[n]],t,e.atoms[a[i]])),r.set(c,l)}});let i=[];for(let[e,t]of r)i.push({label:e,mean:t.reduce((e,t)=>e+t,0)/t.length,min:Math.min(...t),max:Math.max(...t),count:t.length});let a=e=>e.split(`–`).filter(e=>e===`H`).length;return i.sort((e,t)=>a(e.label)-a(t.label)||t.count-e.count),i.slice(0,t)}function oe(e,t=6){let n=[``,`–`,`=`,`≡`],r=new Map;for(let t of e.bonds){let[i,a]=[e.atoms[t.a].el,e.atoms[t.b].el].sort(),o=`${i}${n[t.order]??`–`}${a}`,s=r.get(o)??[];s.push(ne(e.atoms[t.a],e.atoms[t.b])),r.set(o,s)}return[...r].map(([e,t])=>({label:e,mean:t.reduce((e,t)=>e+t,0)/t.length,count:t.length})).sort((e,t)=>t.count-e.count).slice(0,t)}var se;function E(){return(E=t((()=>{se={1:3,2:2,3:1,5:-1,6:-2,7:-3}})))()}function ce(e){return de.get(e)}function le(e){let t=D.get(e);if(t)return t;let n=T[e];if(!n)return;let r=te(n);return D.set(e,r),r}var ue,de,D;function O(){return(O=t((()=>{l(),ee(),E(),ue=c.map(({id:e,name:t,formula:n,aliases:r,tags:i,description:a})=>({id:e,name:t,formula:n,aliases:r,tags:i,description:a})),de=new Map(c.map(e=>[e.id,e])),D=new Map})))()}function et(){try{if(typeof window>`u`||typeof document>`u`||window.WebGLRenderingContext===void 0)return!1;let e=document.createElement(`canvas`);return!!(e.getContext(`webgl2`)||e.getContext(`webgl`))}catch{return!1}}function k(e){return rt[e]??`#ff66cc`}function tt(e){return at[e]??1.8}function nt(e){return parseInt(e.slice(1),16)}var rt,it,at;function ot(){return(ot=t((()=>{rt={H:`#eaf4fb`,C:`#8fa3b8`,N:`#4c7dff`,O:`#ff4d5e`,F:`#9dff7a`,Cl:`#3fe07f`,Br:`#d2693c`,I:`#a463ff`,S:`#ffd23f`,P:`#ff9a3c`,B:`#ffb59e`,Be:`#c9ff5a`,Na:`#b37bff`,Xe:`#4fd8ff`},it=`#ff66cc`,at={H:1.2,C:1.7,N:1.55,O:1.52,F:1.47,Cl:1.75,Br:1.85,I:1.98,S:1.8,P:1.8,B:1.92,Be:1.53,Na:2.27,Xe:2.16}})))()}var st,ct,lt,ut,dt,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,er,tr,nr,rr,ir,ar,or,sr,A;function cr(){return(cr=t((()=>{st=`_frame_18xwm_1`,ct=`_canvasHost_18xwm_33`,lt=`_fallback_18xwm_38`,ut=`_svgLabel_18xwm_48`,dt=`_titleBar_18xwm_55`,en=`_title_18xwm_55`,tn=`_formula_18xwm_67`,nn=`_toolbar_18xwm_69`,rn=`_sep_18xwm_79`,an=`_btn_18xwm_81`,on=`_info_18xwm_102`,sn=`_infoHead_18xwm_119`,cn=`_axe_18xwm_126`,ln=`_dl_18xwm_128`,un=`_accent_18xwm_136`,dn=`_polar_18xwm_138`,er=`_nonpolar_18xwm_139`,tr=`_ionic_18xwm_140`,nr=`_dim_18xwm_141`,rr=`_list_18xwm_143`,ir=`_facts_18xwm_153`,ar=`_legend_18xwm_160`,or=`_legendItem_18xwm_171`,sr=`_missing_18xwm_174`,A={frame:st,canvasHost:ct,fallback:lt,svgLabel:ut,titleBar:dt,title:en,formula:tn,toolbar:nn,sep:rn,btn:an,info:on,infoHead:sn,axe:cn,dl:ln,accent:un,polar:dn,nonpolar:er,ionic:tr,dim:nr,list:rr,facts:ir,legend:ar,legendItem:or,missing:sr}})))()}function lr(e){let t={};for(let n of e.atoms)t[n.el]=ai[n.el]??oi;return{prop:`elem`,map:t}}function ur(e,t){let n=lr(t);switch(e){case`spacefill`:return{sphere:{scale:1,colorscheme:n}};case`stick`:return{stick:{radius:.17,colorscheme:n}};default:return{stick:{radius:.12,colorscheme:n},sphere:{scale:.27,colorscheme:n}}}}function dr(e,t){P--;try{if(e.destroy(),P>0||!t)return;let n=t.getParameter(t.MAX_VERTEX_ATTRIBS);for(let e=0;e<n;e++)t.disableVertexAttribArray(e)}catch{}}function ei(e){return e?(Math.abs(e)>1?String(Math.abs(e)):``)+(e>0?`+`:`−`):``}function ti({id:t,height:n=380,style:i=`ballstick`,spin:a=!1}){let o=ce(t),s=function(e){return T[e]}(t),c=j.useMemo(()=>{try{return le(t)}catch{}},[t]),[l,u]=j.useState(i),[d,f]=j.useState(a),[p,m]=j.useState(!1),[h,g]=j.useState(!0),[_]=j.useState(et),[v,y]=j.useState({style:i,spin:a});(v.style!==i||v.spin!==a)&&(y({style:i,spin:a}),u(i),f(a));let b=j.useRef(null),x=j.useRef(null),[S,C]=j.useState(0);return j.useEffect(()=>{let t=b.current;if(!_||!t||!s||!c)return;let n=!1,i=null,a=null,o;return r(()=>import(`./3Dmol-Bpas_a41.js`).then(t=>e(t.default,1)).then(e=>{if(!n&&(i=e.createViewer(t,{backgroundColor:`black`,backgroundAlpha:0,antialias:!0}),P++,a=i.getRenderer().getContext(),i.addModel(s,`sdf`,{keepH:!0}),i.setStyle({},ur(`ballstick`,c)),i.zoomTo(),i.render(),x.current=i,C(e=>e+1),typeof ResizeObserver<`u`)){let e=i;o=new ResizeObserver(()=>{if(t.clientWidth&&t.clientHeight)try{e.resize(),e.render()}catch{}}),o.observe(t)}}),__vite__mapDeps([0,1])).catch(()=>{x.current=null}),()=>{n=!0,o?.disconnect(),i&&dr(i,a),x.current=null,t.innerHTML=``}},[_,s,c,t]),j.useEffect(()=>{let e=x.current;if(e&&c)try{if(e.setStyle({},ur(l,c)),e.removeAllLabels(),p){let t=c.atoms.length>40;c.atoms.forEach(n=>{t&&n.el===`H`||e.addLabel(n.el+ei(n.charge),{position:{x:n.x,y:n.y,z:n.z},fontSize:12,fontColor:`#d8f3ff`,backgroundColor:`#05080f`,backgroundOpacity:.55,borderThickness:0,inFront:!0,alignment:`center`})})}e.spin(d?`y`:!1,.6),e.render()}catch{}},[l,p,d,c,t,S]),!o||!s||!c?M.jsx(`div`,{className:A.frame,style:{height:n},role:`img`,"aria-label":`Unknown molecule ${t}`,children:M.jsxs(`div`,{className:A.missing,children:[`No structure for “`,t,`”.`]})}):M.jsxs(`figure`,{className:A.frame,style:{height:n},"aria-label":`3D model of ${o.name}`,children:[_?M.jsx(`div`,{ref:b,className:A.canvasHost,"data-testid":`molecule-canvas`}):M.jsx(ii,{mol:c,viewStyle:l,spin:d,labels:p}),M.jsxs(`div`,{className:A.titleBar,children:[M.jsx(`span`,{className:A.title,children:o.name}),M.jsx(`span`,{className:A.formula,children:o.display})]}),M.jsxs(`div`,{className:A.toolbar,role:`toolbar`,"aria-label":`Viewer controls`,children:[Object.keys(N).map(e=>M.jsx(`button`,{type:`button`,className:A.btn,"aria-pressed":l===e,onClick:()=>u(e),children:N[e]},e)),M.jsx(`span`,{className:A.sep}),M.jsx(`button`,{type:`button`,className:A.btn,"aria-pressed":d,onClick:()=>f(e=>!e),children:`Spin`}),M.jsx(`button`,{type:`button`,className:A.btn,"aria-pressed":p,onClick:()=>m(e=>!e),children:`Labels`}),M.jsx(`button`,{type:`button`,className:A.btn,"aria-pressed":h,onClick:()=>g(e=>!e),children:`Info`})]}),h&&M.jsx(ni,{id:t,mol:c}),M.jsx(ri,{mol:c})]})}function ni({id:e,mol:t}){let n=ce(e),r=j.useMemo(()=>ae(t,4),[t]),i=j.useMemo(()=>oe(t,4),[t]),a=n.vsepr;return M.jsxs(`aside`,{className:A.info,"aria-label":`Geometry information`,children:[a&&M.jsxs(`section`,{children:[M.jsxs(`h4`,{className:A.infoHead,children:[`VSEPR · `,a.central,` · `,M.jsx(`span`,{className:A.axe,children:a.axe})]}),M.jsxs(`dl`,{className:A.dl,children:[M.jsx(`dt`,{children:`Electron geometry`}),M.jsx(`dd`,{children:a.electronGeometry}),M.jsx(`dt`,{children:`Molecular shape`}),M.jsx(`dd`,{className:A.accent,children:a.molecularGeometry}),a.hybridization&&M.jsxs(M.Fragment,{children:[M.jsx(`dt`,{children:`Hybridisation`}),M.jsx(`dd`,{children:a.hybridization})]}),M.jsx(`dt`,{children:`Ideal angle`}),M.jsx(`dd`,{children:a.idealAngles}),M.jsx(`dt`,{children:`Observed`}),M.jsx(`dd`,{children:a.observed})]})]}),M.jsxs(`section`,{children:[M.jsx(`h4`,{className:A.infoHead,children:`Polarity`}),M.jsxs(`div`,{className:n.polarity===`polar`?A.polar:n.polarity===`ionic`?A.ionic:A.nonpolar,children:[n.polarity===`ionic`?`Ionic species`:n.polarity===`polar`?`Polar`:`Nonpolar`,n.dipole!==void 0&&M.jsxs(`span`,{className:A.dim,children:[` · μ = `,n.dipole.toFixed(2),` D`]})]})]}),!a&&r.length>0&&M.jsxs(`section`,{children:[M.jsx(`h4`,{className:A.infoHead,children:`Measured angles (model)`}),M.jsx(`ul`,{className:A.list,children:r.map(e=>M.jsxs(`li`,{children:[M.jsx(`span`,{children:e.label}),M.jsxs(`span`,{children:[e.mean.toFixed(1),`°`,e.count>1&&e.max-e.min>1.5?` (${e.min.toFixed(0)}–${e.max.toFixed(0)})`:``]})]},e.label))})]}),M.jsxs(`section`,{children:[M.jsx(`h4`,{className:A.infoHead,children:`Bond lengths (model)`}),M.jsx(`ul`,{className:A.list,children:i.map(e=>M.jsxs(`li`,{children:[M.jsx(`span`,{children:e.label}),M.jsxs(`span`,{children:[e.mean.toFixed(3),` Å`]})]},e.label))})]}),n.facts&&n.facts.length>0&&M.jsx(`ul`,{className:A.facts,children:n.facts.map(e=>M.jsx(`li`,{children:e},e))})]})}function ri({mol:e}){let t=j.useMemo(()=>[...new Set(e.atoms.map(e=>e.el))],[e]);return M.jsx(`div`,{className:A.legend,"aria-label":`Atom colour key`,children:t.map(e=>M.jsxs(`span`,{className:A.legendItem,children:[M.jsx(`i`,{style:{background:k(e),boxShadow:`0 0 6px ${k(e)}`}}),e]},e))})}function ii({mol:e,viewStyle:t,spin:n,labels:r}){let[i,a]=j.useState({yaw:.5,pitch:.35}),o=j.useRef(null);j.useEffect(()=>{if(!n||typeof requestAnimationFrame>`u`)return;let e=0,t=()=>{a(e=>({...e,yaw:e.yaw+.01})),e=requestAnimationFrame(t)};return e=requestAnimationFrame(t),()=>cancelAnimationFrame(e)},[n]);let s=j.useMemo(()=>{let t=e.atoms.length;return e.atoms.reduce((e,n)=>({x:e.x+n.x/t,y:e.y+n.y/t,z:e.z+n.z/t}),{x:0,y:0,z:0})},[e]),c=j.useMemo(()=>Math.max(1.5,...e.atoms.map(e=>Math.hypot(e.x-s.x,e.y-s.y,e.z-s.z)+1)),[e,s]),l=Math.cos(i.yaw),u=Math.sin(i.yaw),d=Math.cos(i.pitch),f=Math.sin(i.pitch),p=e.atoms.map(e=>{let t=e.x-s.x,n=e.y-s.y,r=e.z-s.z,i=l*t+u*r,a=-u*t+l*r,o=d*n-f*a,c=f*n+d*a;return{x:i,y:-o,z:c}}),m=e=>t===`spacefill`?tt(e):t===`stick`?.17:.27*tt(e),h=p.map((e,t)=>t).sort((e,t)=>p[e].z-p[t].z),g=c+(t===`spacefill`?1:.4),_=e=>{o.current={x:e.clientX,y:e.clientY},e.currentTarget.setPointerCapture?.(e.pointerId)},v=e=>{if(!o.current)return;let t=e.clientX-o.current.x,n=e.clientY-o.current.y;o.current={x:e.clientX,y:e.clientY},a(e=>({yaw:e.yaw+t*.01,pitch:Math.max(-1.5,Math.min(1.5,e.pitch+n*.01))}))},y=()=>{o.current=null};return M.jsxs(`svg`,{className:A.fallback,viewBox:`${-g} ${-g} ${2*g} ${2*g}`,preserveAspectRatio:`xMidYMid meet`,onPointerDown:_,onPointerMove:v,onPointerUp:y,onPointerLeave:y,"data-testid":`molecule-fallback`,children:[M.jsx(`defs`,{children:[...new Set(e.atoms.map(e=>e.el))].map(e=>M.jsxs(`radialGradient`,{id:`mv-g-${e}`,cx:`35%`,cy:`35%`,r:`70%`,children:[M.jsx(`stop`,{offset:`0%`,stopColor:`#ffffff`,stopOpacity:.9}),M.jsx(`stop`,{offset:`35%`,stopColor:k(e)}),M.jsx(`stop`,{offset:`100%`,stopColor:k(e),stopOpacity:.55})]},e))}),t!==`spacefill`&&e.bonds.map((n,r)=>{let i=p[n.a],a=p[n.b],o=(i.x+a.x)/2,s=(i.y+a.y)/2;return M.jsxs(`g`,{strokeLinecap:`round`,strokeWidth:t===`stick`?.3:.2,children:[M.jsx(`line`,{x1:i.x,y1:i.y,x2:o,y2:s,stroke:k(e.atoms[n.a].el)}),M.jsx(`line`,{x1:o,y1:s,x2:a.x,y2:a.y,stroke:k(e.atoms[n.b].el)})]},r)}),h.map(t=>{let n=e.atoms[t],i=p[t];return M.jsxs(`g`,{children:[M.jsx(`circle`,{cx:i.x,cy:i.y,r:m(n.el),fill:`url(#mv-g-${n.el})`}),r&&M.jsxs(`text`,{x:i.x,y:i.y,className:A.svgLabel,fontSize:.42,textAnchor:`middle`,dominantBaseline:`central`,children:[n.el,ei(n.charge)]})]},t)})]})}var j,M,N,ai,oi,P;function F(){return(F=t((()=>{j=i(),O(),E(),ot(),cr(),M=a(),n(),N={ballstick:`Ball & stick`,spacefill:`Spacefill`,stick:`Stick`},ai=Object.fromEntries(Object.entries(rt).map(([e,t])=>[e,nt(t)])),oi=nt(it),P=0})))()}function si(e){let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function ci(e){let t=Math.max(0,Math.min(1,e))*(L.length-1),n=Math.min(L.length-2,Math.floor(t)),r=t-n,i=si(L[n]),a=si(L[n+1]),o=i.map((e,t)=>Math.round(e+(a[t]-e)*r));return`rgb(${o[0]}, ${o[1]}, ${o[2]})`}var I,li,L,ui;function di(){return(di=t((()=>{I=[{key:`electronegativity`,label:`Electronegativity (Pauling)`,short:`χ`,unit:``,digits:2,get:e=>e.electronegativity,note:`Increases left → right across a period and decreases down a group; fluorine (3.98) is the maximum.`},{key:`radius`,label:`Covalent radius`,short:`r`,unit:`pm`,digits:0,get:e=>e.radius,note:`Shrinks across a period as effective nuclear charge rises; grows down a group as new shells are added.`},{key:`ie1`,label:`First ionisation energy`,short:`IE₁`,unit:`eV`,digits:2,get:e=>e.ie1,note:`Rises across a period, falls down a group. Dips at groups 13 and 16 reflect a new p subshell and the first paired p electron.`},{key:`electronAffinity`,label:`Electron affinity`,short:`EA`,unit:`eV`,digits:2,get:e=>e.electronAffinity,note:`Energy released on adding an electron. Largest for the halogens (Cl is the maximum). Noble gases, Be, Mg, N, Mn and the group-12 metals do not bind an extra electron; Ca, Sr and Ba bind one only weakly.`}],li=Object.fromEntries(I.map(e=>[e.key,e])),L=[`#173a73`,`#1f6fc0`,`#2fb7e8`,`#4fd8ff`,`#7cff9b`,`#ffe066`,`#ffb347`,`#ff6b6b`],ui=`linear-gradient(90deg, ${L.join(`, `)})`})))()}function R(e){return`${e.n}${H[e.l]}`}function ea(e){let t=[],n=e;for(let e of ia){if(n<=0)break;let r=Math.min(ra[e.l],n);t.push({...e,electrons:r}),n-=r}return t}function z(e){if(!Number.isInteger(e)||e<1||e>118)throw Error(`No element with Z = ${e}`);let t=new Map;for(let n of ea(e))t.set(R(n),n);let n=U[e];if(n)for(let[e,r]of Object.entries(n)){let n=Number(e[0]),i=H.indexOf(e[1]);t.set(e,{n,l:i,electrons:r})}return[...t.values()].filter(e=>e.electrons>0).sort((e,t)=>e.n-t.n||e.l-t.l)}function B(e,t=!1){let n=e=>t?String(e).split(``).map(e=>`⁰¹²³⁴⁵⁶⁷⁸⁹`[+e]).join(``):String(e);return e.map(e=>`${R(e)}${n(e.electrons)}`).join(` `)}function ta(e,t=!1){let n=z(e),r=aa.find(([t])=>t<e);if(!r)return{core:null,valence:n,text:B(n,t)};let i=new Set(z(r[0]).map(R)),a=z(r[0]),o=n.filter(e=>{let t=a.find(t=>t.n===e.n&&t.l===e.l);return!(t&&i.has(R(e))&&t.electrons===e.electrons)});return{core:r[1],valence:o,text:`[${r[1]}] ${B(o,t)}`}}function V(e){let t=[0,0,0,0,0,0,0];for(let n of z(e))t[n.n-1]+=n.electrons;for(;t.length&&t[t.length-1]===0;)t.pop();return t}function na(e,t){let n=2*e+1,r=Array(n).fill(0);for(let e=0;e<t;e++)r[e%n]+=1;return r}var H,ra,ia,U,aa;function W(){return(W=t((()=>{H=`spdf`,ra=[2,6,10,14],ia=(()=>{let e=[];for(let t=1;t<=7;t++)for(let n=0;n<Math.min(t,4);n++)e.push({n:t,l:n});return e.sort((e,t)=>e.n+e.l-(t.n+t.l)||e.n-t.n)})(),U={24:{"3d":5,"4s":1},29:{"3d":10,"4s":1},41:{"4d":4,"5s":1},42:{"4d":5,"5s":1},44:{"4d":7,"5s":1},45:{"4d":8,"5s":1},46:{"4d":10,"5s":0},47:{"4d":10,"5s":1},57:{"4f":0,"5d":1},58:{"4f":1,"5d":1},64:{"4f":7,"5d":1},78:{"5d":9,"6s":1},79:{"5d":10,"6s":1},89:{"5f":0,"6d":1},90:{"5f":0,"6d":2},91:{"5f":2,"6d":1},92:{"5f":3,"6d":1},93:{"5f":4,"6d":1},96:{"5f":7,"6d":1},103:{"6d":0,"7p":1}},aa=[[86,`Rn`],[54,`Xe`],[36,`Kr`],[18,`Ar`],[10,`Ne`],[2,`He`]]})))()}function oa(e){return e.z>=57&&e.z<=71?{row:9,col:3+(e.z-57)}:e.z>=89&&e.z<=103?{row:10,col:3+(e.z-89)}:{row:e.period,col:e.group??3}}var sa,ca,la,ua,da,eo,to,no,ro,io,ao,oo,so,co,lo,uo,es,ts,ns,rs,is,as,os,ss,cs,ls,us,ds,ec,tc,nc,rc,ic,ac,oc,sc,G;function cc(){return(cc=t((()=>{sa=`_wrap_1r88m_1`,ca=`_controls_1r88m_8`,la=`_mode_1r88m_15`,ua=`_grid_1r88m_36`,da=`_groupNum_1r88m_45`,eo=`_periodNum_1r88m_46`,to=`_cell_1r88m_53`,no=`_z_1r88m_84`,ro=`_sym_1r88m_91`,io=`_name_1r88m_97`,ao=`_val_1r88m_106`,oo=`_highlight_1r88m_111`,so=`_pulse_1r88m_225`,co=`_selected_1r88m_116`,lo=`_dimmed_1r88m_120`,uo=`_predicted_1r88m_121`,es=`_placeholder_1r88m_132`,ts=`_fLabel_1r88m_140`,ns=`_readout_1r88m_151`,rs=`_readSym_1r88m_163`,is=`_readZ_1r88m_177`,as=`_readBody_1r88m_178`,os=`_readName_1r88m_179`,ss=`_readConfig_1r88m_181`,cs=`_readDl_1r88m_182`,ls=`_on_1r88m_192`,us=`_legend_1r88m_194`,ds=`_cats_1r88m_195`,ec=`_cat_1r88m_195`,tc=`_predNote_1r88m_216`,nc=`_trendLegend_1r88m_219`,rc=`_trendTitle_1r88m_220`,ic=`_rampRow_1r88m_221`,ac=`_ramp_1r88m_221`,oc=`_noData_1r88m_223`,sc=`_note_1r88m_225`,G={wrap:sa,controls:ca,mode:la,grid:ua,groupNum:da,periodNum:eo,cell:to,z:no,sym:ro,name:io,val:ao,highlight:oo,pulse:so,selected:co,dimmed:lo,predicted:uo,placeholder:es,fLabel:ts,readout:ns,readSym:rs,readZ:is,readBody:as,readName:os,readConfig:ss,readDl:cs,on:ls,legend:us,cats:ds,cat:ec,predNote:tc,trendLegend:nc,trendTitle:rc,rampRow:ic,ramp:ac,noData:oc,note:sc}})))()}function lc(e,t){let n=oa(e);if(t===`ArrowLeft`||t===`ArrowRight`){let e=t===`ArrowRight`?1:-1;return Y.filter(t=>t.row===n.row&&(t.col-n.col)*e>0).sort((t,n)=>(t.col-n.col)*e)[0]?.e??null}if(t===`ArrowUp`||t===`ArrowDown`){let e=X.indexOf(n.row),r=t===`ArrowDown`?1:-1;for(let t=e+r;t>=0&&t<X.length;t+=r){let e=Y.filter(e=>e.row===X[t]);if(!e.length)continue;let r=e.find(e=>e.col===n.col);return r?r.e:e.sort((e,t)=>Math.abs(e.col-n.col)-Math.abs(t.col-n.col))[0].e}return null}return t===`Home`?Y.filter(e=>e.row===n.row).sort((e,t)=>e.col-t.col)[0].e:t===`End`?Y.filter(e=>e.row===n.row).sort((e,t)=>t.col-e.col)[0].e:null}function K(e,t){return e===null?`—`:e.toFixed(t)}function uc({onSelect:e,highlight:t}){let[n,r]=q.useState(`category`),[i,a]=q.useState(null),[o,s]=q.useState(null),[c,l]=q.useState(`H`),[u,d]=q.useState(null),g=q.useRef(new Map),_=q.useMemo(()=>new Set((t??[]).map(e=>e.trim()).filter(Boolean)),[t]),v=n===`category`?null:li[n],y=q.useMemo(()=>v?function(e,t){let n=t.map(e.get).filter(e=>e!==null);return[Math.min(...n),Math.max(...n)]}(v,f):null,[v]),b=q.useCallback(t=>{a(t),l(t),e?.(t)},[e]),x=(e,t)=>{if(e.key===`Enter`||e.key===` `){e.preventDefault(),b(t.symbol);return}let n=lc(t,e.key);n&&(e.preventDefault(),l(n.symbol),s(n.symbol),g.current.get(n.symbol)?.focus())},S=p[o??i??c]??f[0],C=e=>{if(!v||!y)return h[e.category];let t=v.get(e);return t===null?`#3a4a5a`:ci((t-y[0])/(y[1]-y[0]||1))};return J.jsxs(`div`,{className:G.wrap,children:[J.jsxs(`div`,{className:G.controls,role:`radiogroup`,"aria-label":`Colour elements by`,children:[J.jsx(`button`,{type:`button`,role:`radio`,"aria-checked":n===`category`,className:G.mode,onClick:()=>r(`category`),children:`Category`}),I.map(e=>J.jsx(`button`,{type:`button`,role:`radio`,"aria-checked":n===e.key,className:G.mode,onClick:()=>r(e.key),children:e.label},e.key))]}),J.jsxs(`div`,{className:G.grid,role:`grid`,"aria-label":`Periodic table of the elements`,children:[[...Array(18)].map((e,t)=>J.jsx(`div`,{className:G.groupNum,style:{gridRow:1,gridColumn:t+2},"aria-hidden":!0,children:t+1},`g${t}`)),[1,2,3,4,5,6,7].map(e=>J.jsx(`div`,{className:G.periodNum,style:{gridRow:e+1,gridColumn:1},"aria-hidden":!0,children:e},`p${e}`)),J.jsx(dc,{el:S,mode:n}),J.jsx(`div`,{className:G.placeholder,style:{gridRow:7,gridColumn:4},"aria-hidden":!0,children:`57–71`}),J.jsx(`div`,{className:G.placeholder,style:{gridRow:8,gridColumn:4},"aria-hidden":!0,children:`89–103`}),J.jsx(`div`,{className:G.fLabel,style:{gridRow:10,gridColumn:`2 / 4`},"aria-hidden":!0,children:`Lanthanides`}),J.jsx(`div`,{className:G.fLabel,style:{gridRow:11,gridColumn:`2 / 4`},"aria-hidden":!0,children:`Actinides`}),Y.map(({e,row:t,col:n})=>{let r=C(e),a=_.size>0&&!_.has(e.symbol)||u!==null&&e.category!==u,o=v?.get(e)??null,d={gridRow:t+1,gridColumn:n+1,"--cell":r};return J.jsxs(`button`,{ref:t=>{t?g.current.set(e.symbol,t):g.current.delete(e.symbol)},type:`button`,role:`gridcell`,className:[G.cell,_.has(e.symbol)?G.highlight:``,i===e.symbol?G.selected:``,a?G.dimmed:``,e.z>=104?G.predicted:``].join(` `),style:d,tabIndex:c===e.symbol?0:-1,"aria-label":`${e.name}, ${e.symbol}, atomic number ${e.z}${v?`, ${v.label} ${K(o,v.digits)} ${v.unit}`:`, ${m[e.category]}`}`,"aria-selected":i===e.symbol,"data-symbol":e.symbol,onClick:()=>b(e.symbol),onMouseEnter:()=>s(e.symbol),onMouseLeave:()=>s(null),onFocus:()=>{l(e.symbol),s(e.symbol)},onKeyDown:t=>x(t,e),children:[J.jsx(`span`,{className:G.z,children:e.z}),J.jsx(`span`,{className:G.sym,children:e.symbol}),J.jsx(`span`,{className:G.name,children:e.name}),v&&J.jsx(`span`,{className:G.val,children:K(o,v.digits)})]},e.symbol)})]}),J.jsx(`div`,{className:G.legend,"aria-label":`Legend`,children:v&&y?J.jsxs(`div`,{className:G.trendLegend,children:[J.jsxs(`div`,{className:G.trendTitle,children:[v.label,v.unit?` (${v.unit})`:``]}),J.jsxs(`div`,{className:G.rampRow,children:[J.jsx(`span`,{children:y[0].toFixed(v.digits)}),J.jsx(`div`,{className:G.ramp,style:{background:ui}}),J.jsx(`span`,{children:y[1].toFixed(v.digits)}),J.jsxs(`span`,{className:G.noData,children:[J.jsx(`i`,{}),`no data`]})]}),J.jsx(`p`,{className:G.note,children:v.note})]}):J.jsxs(`div`,{className:G.cats,children:[Object.keys(m).map(e=>J.jsxs(`button`,{type:`button`,className:G.cat,"aria-pressed":u===e,style:{"--cell":h[e]},onClick:()=>d(t=>t===e?null:e),children:[J.jsx(`i`,{}),m[e]]},e)),J.jsxs(`span`,{className:G.predNote,children:[J.jsx(`i`,{}),`Z ≥ 104: properties largely predicted`]})]})})]})}function dc({el:e,mode:t}){let n=h[e.category],r=ta(e.z,!0).text;return J.jsxs(`div`,{className:G.readout,style:{gridRow:`2 / 5`,gridColumn:`4 / 14`,"--cell":n},"aria-live":`polite`,children:[J.jsxs(`div`,{className:G.readSym,children:[J.jsx(`span`,{className:G.readZ,children:e.z}),J.jsx(`span`,{children:e.symbol})]}),J.jsxs(`div`,{className:G.readBody,children:[J.jsxs(`div`,{className:G.readName,children:[e.name,` `,J.jsx(`span`,{children:m[e.category]})]}),J.jsx(`div`,{className:G.readConfig,children:r}),J.jsxs(`dl`,{className:G.readDl,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{children:`Mass`}),J.jsx(`dd`,{children:u(e)})]}),J.jsxs(`div`,{className:t===`electronegativity`?G.on:``,children:[J.jsx(`dt`,{children:`χ`}),J.jsx(`dd`,{children:K(e.electronegativity,2)})]}),J.jsxs(`div`,{className:t===`radius`?G.on:``,children:[J.jsxs(`dt`,{children:[`r`,J.jsx(`sub`,{children:`cov`})]}),J.jsxs(`dd`,{children:[e.radius??`—`,e.radius?` pm`:``]})]}),J.jsxs(`div`,{className:t===`ie1`?G.on:``,children:[J.jsx(`dt`,{children:`IE₁`}),J.jsxs(`dd`,{children:[K(e.ie1,3),e.ie1?` eV`:``]})]}),J.jsxs(`div`,{className:t===`electronAffinity`?G.on:``,children:[J.jsx(`dt`,{children:`EA`}),J.jsxs(`dd`,{children:[e.eaUnbound?`< 0`:K(e.electronAffinity,3),e.electronAffinity?` eV`:``]})]})]})]})]})}var q,J,Y,X;function el(){return(el=t((()=>{q=i(),g(),di(),W(),cc(),J=a(),Y=f.map(e=>({e,...oa(e)})),X=[1,2,3,4,5,6,7,9,10]})))()}var tl,nl,rl,il,al,ol,sl,cl,ll,ul,dl,eu,tu,nu,ru,iu,au,ou,su,cu,lu,uu,du,ed,td,nd,rd,id,ad,od,sd,cd,ld,ud,dd,ef,tf,nf,rf,Z;function af(){return(af=t((()=>{tl=`_card_1yal9_1`,nl=`_header_1yal9_12`,rl=`_tile_1yal9_14`,il=`_tileZ_1yal9_26`,al=`_tileSym_1yal9_27`,ol=`_tileMass_1yal9_28`,sl=`_headText_1yal9_30`,cl=`_name_1yal9_31`,ll=`_badges_1yal9_32`,ul=`_badge_1yal9_32`,dl=`_badgeMuted_1yal9_33`,eu=`_badgeWarn_1yal9_33`,tu=`_summary_1yal9_43`,nu=`_body_1yal9_45`,ru=`_props_1yal9_51`,iu=`_h3_1yal9_58`,au=`_shorthand_1yal9_66`,ou=`_fullConfig_1yal9_67`,su=`_exNote_1yal9_68`,cu=`_small_1yal9_76`,lu=`_boxes_1yal9_78`,uu=`_coreBox_1yal9_79`,du=`_subshell_1yal9_87`,ed=`_boxRow_1yal9_88`,td=`_box_1yal9_78`,nd=`_up_1yal9_102`,rd=`_down_1yal9_103`,id=`_subLabel_1yal9_104`,ad=`_bohrWrap_1yal9_106`,od=`_bohr_1yal9_106`,sd=`_orbit_1yal9_108`,cd=`_spin_1yal9_133`,ld=`_electron_1yal9_109`,ud=`_nucText_1yal9_110`,dd=`_nucSub_1yal9_111`,ef=`_shells_1yal9_112`,tf=`_dl_1yal9_118`,nf=`_prop_1yal9_51`,rf=`_missing_1yal9_133`,Z={card:tl,header:nl,tile:rl,tileZ:il,tileSym:al,tileMass:ol,headText:sl,name:cl,badges:ll,badge:ul,badgeMuted:dl,badgeWarn:eu,summary:tu,body:nu,props:ru,h3:iu,shorthand:au,fullConfig:ou,exNote:su,small:cu,boxes:lu,coreBox:uu,subshell:du,boxRow:ed,box:td,up:nd,down:rd,subLabel:id,bohrWrap:ad,bohr:od,orbit:sd,spin:cd,electron:ld,nucText:ud,nucSub:dd,shells:ef,dl:tf,prop:nf,missing:rf}})))()}function of(e){return e>0?`+${e}`:e<0?`−${Math.abs(e)}`:`0`}function sf(e){let t=e.group?`group ${e.group}, period ${e.period}`:`the ${e.category===`lanthanide`?`4f`:`5f`} series (period ${e.period})`,n=m[e.category].toLowerCase(),r=/^[aeiou]/.test(n)?`an`:`a`,i=e.phase===`unknown`?`Its bulk properties have never been measured; only a few atoms have ever been made.`:`It is a ${e.phase} at 25 °C and 1 bar.`;return`${e.name} (Z = ${e.z}) is ${r} ${n} in ${t}, in the ${e.block}-block. ${i}`}function cf({symbol:e}){var t;let n=y(e)??e,r=p[n];if(!r)return $.jsxs(`div`,{className:Z.missing,role:`alert`,children:[`Unknown element “`,e,`”.`]});let i=h[r.category],a=z(r.z),o=ta(r.z,!0),s=r.z>=103,c=U[r.z],l=function(e){return z(e).reduce((e,t)=>e+na(t.l,t.electrons).filter(e=>e===1).length,0)}(r.z);return $.jsxs(`article`,{className:Z.card,style:{"--cell":i},"aria-label":`${r.name} details`,children:[$.jsxs(`header`,{className:Z.header,children:[$.jsxs(`div`,{className:Z.tile,children:[$.jsx(`span`,{className:Z.tileZ,children:r.z}),$.jsx(`span`,{className:Z.tileSym,children:r.symbol}),$.jsx(`span`,{className:Z.tileMass,children:u(r)})]}),$.jsxs(`div`,{className:Z.headText,children:[$.jsx(`h2`,{className:Z.name,children:r.name}),$.jsxs(`div`,{className:Z.badges,children:[$.jsx(`span`,{className:Z.badge,children:m[r.category]}),$.jsxs(`span`,{className:Z.badgeMuted,children:[r.block,`-block`]}),r.group&&$.jsxs(`span`,{className:Z.badgeMuted,children:[`Group `,r.group]}),$.jsxs(`span`,{className:Z.badgeMuted,children:[`Period `,r.period]}),c&&$.jsx(`span`,{className:Z.badgeWarn,children:`Aufbau exception`}),s&&$.jsx(`span`,{className:Z.badgeWarn,children:`Predicted configuration`})]}),$.jsx(`p`,{className:Z.summary,children:sf(r)})]})]}),$.jsxs(`div`,{className:Z.body,children:[$.jsxs(`section`,{className:Z.config,"aria-label":`Electron configuration`,children:[$.jsx(`h3`,{className:Z.h3,children:`Electron configuration`}),$.jsx(`div`,{className:Z.shorthand,children:o.text}),$.jsx(`div`,{className:Z.fullConfig,children:B(a,!0)}),c&&ep[r.z]&&$.jsx(`p`,{className:Z.exNote,children:ep[r.z]}),$.jsx(lf,{shells:o.core?o.valence:a,core:o.core}),$.jsxs(`p`,{className:Z.small,children:[l===0?`No unpaired electrons (diamagnetic atom).`:`${l} unpaired electron${l>1?`s`:``} (paramagnetic atom).`,` `,`Boxes fill by Hund’s rule: one electron per orbital with parallel spins before any pairing.`]})]}),$.jsxs(`section`,{className:Z.bohrWrap,"aria-label":`Bohr model`,children:[$.jsx(`h3`,{className:Z.h3,children:`Bohr model`}),$.jsx(uf,{z:r.z,symbol:r.symbol,color:i}),$.jsx(`div`,{className:Z.shells,children:V(r.z).map((e,t)=>$.jsxs(`span`,{children:[$.jsxs(`b`,{children:[`n=`,t+1]}),` `,e]},t))})]}),$.jsxs(`section`,{className:Z.props,"aria-label":`Properties`,children:[$.jsx(`h3`,{className:Z.h3,children:`Properties`}),$.jsxs(`dl`,{className:Z.dl,children:[$.jsx(Q,{k:`Atomic number`,v:String(r.z)}),$.jsx(Q,{k:r.massIsMassNumber?`Mass number (longest-lived isotope)`:`Standard atomic weight`,v:r.massIsMassNumber?u(r):`${u(r)} u`}),$.jsx(Q,{k:`Electronegativity (Pauling)`,v:r.electronegativity?.toFixed(2)??`not assigned`}),$.jsx(Q,{k:`Covalent radius`,v:r.radius===null?`unknown`:`${r.radius} pm`}),$.jsx(Q,{k:`1st ionisation energy`,v:r.ie1===null?`unknown`:`${r.ie1.toFixed(3)} eV · ${(r.ie1*df).toFixed(0)} kJ/mol`}),$.jsx(Q,{k:`Electron affinity`,v:r.eaUnbound?`< 0 (anion not bound)`:r.electronAffinity===null?`not well established`:`${r.electronAffinity.toFixed(3)} eV · ${(r.electronAffinity*df).toFixed(0)} kJ/mol`}),$.jsx(Q,{k:`Common oxidation states`,v:r.oxidationStates.length?r.oxidationStates.map(of).join(`, `):r.z>=104?`unknown`:`0 (no common compounds)`}),$.jsx(Q,{k:`Phase (25 °C, 1 bar)`,v:r.phase}),$.jsx(Q,{k:`Valence electrons (outer shell)`,v:String(V(r.z).at(-1)??0)+` in the ${(t=V(r.z).length)===1?`1st`:t===2?`2nd`:t===3?`3rd`:`${t}th`} shell`})]})]})]})]})}function Q({k:e,v:t}){return $.jsxs(`div`,{className:Z.prop,children:[$.jsx(`dt`,{children:e}),$.jsx(`dd`,{children:t})]})}function lf({shells:e,core:t}){return $.jsxs(`div`,{className:Z.boxes,role:`img`,"aria-label":`Orbital diagram: ${t?`[${t}] `:``}${B(e)}`,children:[t&&$.jsxs(`div`,{className:Z.coreBox,children:[`[`,t,`]`]}),e.map(e=>$.jsxs(`div`,{className:Z.subshell,children:[$.jsx(`div`,{className:Z.boxRow,children:na(e.l,e.electrons).map((e,t)=>$.jsxs(`span`,{className:Z.box,"data-electrons":e,children:[e>=1&&$.jsx(`span`,{className:Z.up,children:`↑`}),e===2&&$.jsx(`span`,{className:Z.down,children:`↓`})]},t))}),$.jsx(`div`,{className:Z.subLabel,children:R(e)})]},R(e)))]})}function uf({z:e,symbol:t,color:n,size:r=220}){let i=V(e),a=r/2,o=(a-22-8)/Math.max(1,i.length);return $.jsxs(`svg`,{className:Z.bohr,viewBox:`0 0 ${r} ${r}`,width:`100%`,role:`img`,"aria-label":`Bohr model of ${t}: shells ${i.join(`, `)}`,children:[$.jsx(`defs`,{children:$.jsxs(`radialGradient`,{id:`bohr-nuc-${t}`,children:[$.jsx(`stop`,{offset:`0%`,stopColor:`#fff`}),$.jsx(`stop`,{offset:`45%`,stopColor:n}),$.jsx(`stop`,{offset:`100%`,stopColor:n,stopOpacity:.2})]})}),i.map((e,t)=>{let n=22+o*(t+1),r=6+t*4;return $.jsxs(`g`,{children:[$.jsx(`circle`,{cx:a,cy:a,r:n,fill:`none`,stroke:`rgba(90,200,255,0.3)`,strokeDasharray:`2 3`}),$.jsx(`g`,{className:Z.orbit,style:{animationDuration:`${r}s`,animationDirection:t%2?`reverse`:`normal`,transformOrigin:`${a}px ${a}px`},children:Array.from({length:e},(t,r)=>{let i=2*Math.PI*r/e;return $.jsx(`circle`,{cx:a+n*Math.cos(i),cy:a+n*Math.sin(i),r:e>18?1.6:2.4,className:Z.electron},r)})})]},t)}),$.jsx(`circle`,{cx:a,cy:a,r:18,fill:`url(#bohr-nuc-${t})`}),$.jsx(`text`,{x:a,y:a,textAnchor:`middle`,dominantBaseline:`central`,className:Z.nucText,children:t}),$.jsxs(`text`,{x:a,y:a+12,textAnchor:`middle`,dominantBaseline:`central`,className:Z.nucSub,children:[e,`+`]})]})}var $,df,ep;function tp(){return(tp=t((()=>{g(),W(),w(),af(),$=a(),df=96.485,ep={24:`Chromium promotes a 4s electron into 3d: the half-filled 3d⁵ subshell, with six parallel spins, lowers the energy through exchange stabilisation.`,29:`Copper prefers a completely filled 3d¹⁰ subshell with a single 4s electron over 3d⁹ 4s².`,41:`In the 4d series the 4d and 5s energies are so close that several atoms (Nb, Mo, Ru, Rh, Ag) keep only one 5s electron.`,42:`Molybdenum mirrors chromium, giving a half-filled 4d⁵ subshell plus 5s¹.`,44:`Ruthenium is 4d⁷ 5s¹ because the 4d and 5s orbitals are nearly degenerate for this element.`,45:`Rhodium is 4d⁸ 5s¹; the 5s and 4d levels lie close together across the second transition series.`,46:`Palladium is the most striking case: it has no 5s electrons at all ([Kr] 4d¹⁰), the only such ground state in the periodic table.`,47:`Silver follows copper: a full 4d¹⁰ subshell and a single 5s electron.`,57:`Lanthanum puts its first electron beyond the xenon core into 5d, not 4f; the 4f orbitals only drop below 5d from cerium onward.`,58:`Cerium keeps one electron in 5d alongside a single 4f electron.`,64:`Gadolinium places one electron in 5d to keep a half-filled 4f⁷ subshell.`,78:`Platinum is 5d⁹ 6s¹; relativistic and exchange effects make this lower than 5d⁸ 6s².`,79:`Gold, like copper and silver, has a filled d subshell (5d¹⁰) and one s electron. Relativistic contraction of 6s also gives gold its colour.`,89:`Actinium, like lanthanum, uses 6d before 5f.`,90:`Thorium has no 5f electrons in the ground state; it is 6d² 7s².`,91:`In the early actinides (Pa, U, Np) the 5f and 6d levels are close, so one electron sits in 6d.`,92:`Uranium is 5f³ 6d¹ 7s²; the closeness of 5f and 6d energies gives uranium its many accessible oxidation states.`,93:`Neptunium keeps one 6d electron, as do Pa and U.`,96:`Curium mirrors gadolinium: one electron goes to 6d so that 5f stays half-filled (5f⁷).`,103:`Lawrencium is predicted (and supported by its low ionisation energy) to be 7s² 7p¹ rather than 6d¹ 7s², because relativistic effects stabilise 7p.`}})))()}function np(e){let t=v(e);if(!t)return null;let{id:n,name:r,formula:i,aliases:a,tags:o,description:s}=t;return{id:n,name:r,formula:i,aliases:a,tags:o,description:s}}function rp(e){return y(e)}function ip(){return(ip=t((()=>{w(),O(),F(),el(),tp(),g(),W()})))()}export{tp as a,ti as c,ue as d,cf as i,F as l,np as n,uc as o,ip as r,el as s,rp as t,O as u};