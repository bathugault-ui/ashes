// ─────────────────────────────────────────────────────────────
//  RÉGLAGES DU RENDU : tout se règle ici (style anime dessiné)
// ─────────────────────────────────────────────────────────────
const RG={
 // 1. Personnages
 contour:.0056,        // épaisseur du trait noir (0 = aucun)
 contourNoir:.96,      // 1 = noir pur, .7 = teinté par la couleur du perso
 relief:.55,           // plis dessinés par l'ombre (0 = corps lisse, 1 = très détaillé)
 ombrePerso:[.56,.53,.76],// couleur de l'ombre sur les vêtements
 jourPerso:1.10,       // clarté du côté éclairé
 feuxPerso:.38,        // lueur des feux et lanternes sur le corps
 lisere:.85,           // liseré clair au bord du corps, qui le détache du sol
 brillance:.75,        // reflet franc du métal et du cuir (0 = mat)
 blancMax:.90,         // blanc le plus clair
 ombrePied:.62,        // force de l'ombre ronde sous les pieds
 ombreTaille:.80,
 // 2. Décor
 contourDecor:.022,    // trait noir autour des objets
 ombre:[.50,.47,.68],  // couleur des zones à l'ombre
 jour:[.96,.95,.98],   // couleur des zones éclairées
 feux:.55,             // lueur des feux et lanternes
 ombresSol:.40,        // force des ombres portées sur le sol
 // 3. Image
 exposition:1.06,      // clarté générale
 couleurs:1.12,        // richesse des couleurs (1 = neutre)
 // 4. Netteté : définition de l'écran, réduite seulement si ça aide vraiment
 pixelMax:3,
 pixelMin:1.7,
 // anciens réglages gardés pour les vieux effets
 contraste:0,cielHaut:[0,0,0],cielBas:[0,0,0],soleil:1,grilleSol:0,tressage:0,lignesSol:1,nettete:0,grain:0,coins:0,flouFond:0,brume:0,creux:1,lampe:0,
};
const GF=v=>Array.isArray(v)?'vec3('+v.map(GF).join(',')+')':(+v).toFixed(5);
