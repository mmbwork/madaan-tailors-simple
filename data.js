/* Every word, photo and link that can change lives here. The admin dashboard will edit this data. */
window.SITE={
whatsapp:"919999556409",
phones:[["+91 99995 56409","+919999556409"],["+91 99999 20502","+919999920502"]],
instagram:"https://www.instagram.com/madaan_tailors/",
map:"https://maps.app.goo.gl/QVFuuXANu8JbU6gp7",
address:["WZ-341, Rani Bagh Road, near Shakurbasti railway station","Rishi Nagar, Pitampura, Delhi 110034"],
/* opening and closing time for Sunday to Saturday, on a 24 hour clock. null means closed. from the shop's Google listing */
hours:[[11,22],null,[11,21.5],[11,21.5],[11,21.5],[11,21.5],[11,21.5]],
rating:{score:"4.4",count:472},
notices:["Made to measure in Rani Bagh, Delhi","We send outfits all over India","Ask us anything on WhatsApp"],
hero:[
{img:"h0",title:"The wedding edit",text:"Sherwanis in ivory, cut to your measurements.",link:"shop/sherwanis",cta:"Shop sherwanis",tone:"light"},
{img:"h1",title:"After dark",text:"Tuxedos and jackets for the reception.",link:"shop/tuxedos",cta:"Shop tuxedos",tone:"dark"},
{img:"h2",title:"Colour for the groom",text:"Deep shades, worn with a shawl or a stole.",link:"occasion/wedding",cta:"Shop wedding",tone:"light"}],
looks:[
{id:"diamond-sherwani",name:"Diamond motif sherwani",cat:"sherwanis",img:"p-diamond",more:["d-diamond"],isNew:1,line:"Ivory, worn open over a pleated inner, with motifs in rose and bronze.",change:"The motif colour can be matched to her outfit.",wear:["Wedding","Haldi"]},
{id:"silver-paisley-tuxedo",name:"Silver paisley tuxedo",cat:"tuxedos",img:"p-silver",more:["d-silver","p-x"],isNew:1,line:"Black suiting with silver beadwork and a plain satin lapel.",change:"Keep the beadwork to one shoulder for something quieter.",wear:["Reception","Sangeet"]},
{id:"maroon-velvet-sherwani",name:"Maroon velvet sherwani",cat:"sherwanis",img:"p-maroon",more:["d-maroon","f-maroon"],isNew:1,standin:1,line:"Velvet with gold embroidery, worn with a matching dupatta.",change:"Also possible in bottle green or midnight blue.",wear:["Wedding"]},
{id:"paisley-kurta",name:"Amber paisley kurta",cat:"kurtas",img:"p-paisley",more:["d-paisley","f-paisley"],isNew:1,line:"A short printed kurta, picked out in sequins.",change:"Choose another print from the shelves in the shop.",wear:["Haldi","Mehendi"]},
{id:"ivory-wave-sherwani",name:"Ivory wave sherwani",cat:"sherwanis",img:"p-wave",more:["d-wave"],line:"Corded gold curves with small pearls between them.",change:"Ask for the same lines in ivory thread.",wear:["Wedding"]},
{id:"gold-vein-jacket",name:"Gold vein tuxedo",cat:"tuxedos",img:"p-gold",more:["d-gold"],line:"Black, with uneven lines of gold edged in beads.",change:"Change the gold to antique silver.",wear:["Sangeet","Reception"]},
{id:"lilac-jacket-set",name:"Lilac kurta and jacket set",cat:"kurtas",img:"p-lilac",more:["d-lilac","f-lilac"],standin:1,line:"A soft lilac kurta under a woven sleeveless jacket.",change:"The jacket can be made in a contrast colour.",wear:["Mehendi","Haldi"]},
{id:"midnight-embroidered-sherwani",name:"Midnight embroidered sherwani",cat:"sherwanis",img:"p-navy",more:["d-navy","f-navy"],standin:1,line:"Rows of fine embroidery with a gold bordered dupatta.",change:"Leave out the dupatta for a cleaner line.",wear:["Wedding","Reception"]},
{id:"mirror-mosaic-jacket",name:"Mirror mosaic jacket",cat:"indo-western",img:"p-mosaic",more:["d-mosaic"],line:"Black on black, set with small mirrors outlined in beads.",change:"Works in deep maroon as well.",wear:["Sangeet","Reception"]},
{id:"cream-woven-sherwani",name:"Cream woven sherwani",cat:"sherwanis",img:"p-cream",more:["d-cream"],standin:1,line:"A textured cream weave over a pale inner.",change:"Add a pocket square in the wedding colour.",wear:["Wedding","Haldi"]},
{id:"midnight-tuxedo",name:"Crystal black tuxedo",cat:"tuxedos",img:"p-midnight",more:["d-midnight"],line:"A black three-piece with a light scatter of crystals.",change:"Leave the crystals out for a black tie dinner.",wear:["Reception"]},
{id:"plum-shawl-set",name:"Plum kurta with shawl",cat:"kurtas",img:"p-plum",more:["d-plum"],standin:1,line:"Tone on tone embroidery under a woven maroon shawl.",change:"Wear it without the shawl for smaller functions.",wear:["Wedding","Mehendi"]}],
cloths:[
{id:"ivory",name:"Ivory",hex:"#efe8da",wall:"#b5866b",ink:"#fff4e4"},
{id:"maroon",name:"Maroon",hex:"#7a1828",wall:"#dcc4ae",ink:"#7a1828"},
{id:"green",name:"Emerald",hex:"#1c5a44",wall:"#ddd3bd",ink:"#1c5a44"},
{id:"midnight",name:"Midnight",hex:"#22305a",wall:"#c3c9cb",ink:"#22305a"},
{id:"rose",name:"Rose",hex:"#dc9d98",wall:"#7f8b75",ink:"#ffe9e2"},
{id:"mustard",name:"Marigold",hex:"#d79a34",wall:"#7a4232",ink:"#ffd58c"}],
categories:[
{id:"sherwanis",name:"Sherwanis",img:"p-cream",text:"For the wedding day. Every one is cut to your measurements."},
{id:"tuxedos",name:"Tuxedos",img:"p-x",text:"For receptions and cocktail nights, plain or with handwork."},
{id:"indo-western",name:"Indo-western",img:"p-mosaic",text:"Stand collars, sharp shoulders and handwork that catches light."},
{id:"kurtas",name:"Kurtas",img:"p-plum",text:"Light enough for long afternoons, with or without a jacket."}],
occasions:[
{id:"haldi",name:"Haldi",img:"o-haldi",text:"Light, easy clothes that you can sit on the floor in."},
{id:"mehendi",name:"Mehendi",img:"o-mehendi",text:"Soft colours and prints for an afternoon outdoors."},
{id:"sangeet",name:"Sangeet",img:"o-sangeet",text:"Beads and mirrors that earn their place under stage lights."},
{id:"wedding",name:"Wedding",img:"o-wedding",text:"Start with the colours of the day, and we'll match the handwork."},
{id:"reception",name:"Reception",img:"o-reception",text:"Tuxedos and dark jackets, as quiet or as loud as you like."}],
steps:[
["Choose","Pick a piece from the site, or send us a photo of something you like."],
["Measure","Visit us in Rani Bagh to be measured. If you live outside Delhi, message us and we'll tell you how it works."],
["Try it on","We pin it on you, adjust it, and finish it once it sits right."]],
reels:[
{name:"Ivory wave sherwani",v:"wave",url:"https://www.instagram.com/madaan_tailors/reel/Dfbh37ey6yA/"},
{name:"Silver paisley tuxedo",v:"bow",url:"https://www.instagram.com/madaan_tailors/reel/DfL0mcISvRx/"},
{name:"Mirror mosaic jacket",v:"mosaic",url:"https://www.instagram.com/madaan_tailors/reel/DfT3O59SLER/"},
{name:"Diamond motif sherwani",v:"diamond",url:"https://www.instagram.com/madaan_tailors/reel/DfL4s00ykCi/"}],
about:["Madaan Tailors & Drapers is a menswear shop in Rani Bagh, Delhi, run by Kapil and Kunal.","You choose the cloth from the shelves, or bring a photo of what you have in mind. We measure you, cut it for you and fit it on you before it is finished."],
sizes:["Made to my measurements","S","M","L","XL","XXL"],
garments:["Sherwani","Tuxedo","Indo-western","Kurta","Suit","Not sure yet"],
faq:[["I live outside Delhi. Can you still make it?","Yes, we send outfits all over India. Message us with your city and date and we'll tell you how measuring works."],["Can you make something from a photo?","Send the photo on WhatsApp. We'll tell you what we can do the same and what we would change."],["How much will it cost, and how long will it take?","Both depend on the cloth and the handwork. Tell us your date first and we'll give you a clear answer."]]};
