import React from 'react';
import type { Animal } from './animals';

import lionSkeleton from './photos/anatomy/lion-skeleton.jpg';
import bitisSkeleton from './photos/anatomy/bitis-gabonica-skeleton.jpg';
import dugongSkeleton1895 from './photos/anatomy/dugong-skeleton-1895.jpg';
import dugongSkeletonMuseum from './photos/anatomy/dugong-skeleton-goteborg.jpg';
import chacmaSkeleton1911 from './photos/anatomy/chacma-skeleton-1911.jpg';
import chameleonSkeletonDumeril from './photos/anatomy/chameleon-skeleton-dumeril.jpg';
import bateleurSkeleton from './photos/anatomy/bateleur-skeleton.jpg';
import giraffeSkeletonGout from './photos/anatomy/giraffe-skeleton-gout.jpg';
import hartebeestSkeletonBuffon from './photos/anatomy/hartebeest-skeleton-buffon.jpg';
import hartebeestSkullSwayne from './photos/anatomy/swaynes-hartebeest-skull-1898.jpg';
import dorcasSkeletonBuffon from './photos/anatomy/dorcas-skeleton-buffon.jpg';
import lionPlateSkeleton from './photos/anatomy/lion-plate-skeleton.jpg';
import lionPlateMuscles from './photos/anatomy/lion-plate-muscles.jpg';
import lionPlateHead from './photos/anatomy/lion-plate-head.jpg';
import lionSpoor from './photos/anatomy/lion-spoor.jpg';
import leopardSkeleton from './photos/anatomy/leopard-skeleton.jpg';
import leopardTracks from './photos/anatomy/leopard-tracks.jpg';
import leopardClawmarks from './photos/anatomy/leopard-clawmarks.jpg';
import leopardStructure from './photos/anatomy/leopard-structure.png';
import leopardStomach from './photos/anatomy/leopard-stomach-buffon.jpg';
import leopardUrogenital from './photos/anatomy/leopard-urogenital-buffon.jpg';
import leopardExterior from './photos/anatomy/leopard-exterior.jpg';
import elephantSkeleton from './photos/anatomy/elephant-skeleton.jpg';
import elephantExternal from './photos/anatomy/elephant-external.jpg';
import elephantFeet from './photos/anatomy/elephant-feet.jpg';
import elephantHeart from './photos/anatomy/elephant-heart.jpg';
import elephantSkulls from './photos/anatomy/elephant-skulls.jpg';
import elephantSpoor from './photos/anatomy/elephant-spoor.jpg';
import whiterhinoBrain from './photos/anatomy/whiterhino-brain.jpg';
import blackrhinoBrain from './photos/anatomy/blackrhino-brain.jpg';
import whiterhinoSkulls from './photos/anatomy/whiterhino-skulls.jpg';
import blackrhinoOrgans from './photos/anatomy/black-rhino-organs.jpg';
import blackrhinoSpoor from './photos/anatomy/black-rhino-spoor-eye.jpg';
import blackrhinoSkeleton from './photos/anatomy/blackrhino-skeleton.jpg';
import blackrhinoSkull from './photos/anatomy/blackrhino-skull.jpg';
import blackrhinoHornsPage from './photos/anatomy/blackrhino-horns-page.png';
import rhinoSpoorStigand from './photos/anatomy/rhino-spoor-stigand.jpg';
import whiterhinoSkeletonMnhn from './photos/anatomy/whiterhino-skeleton-mnhn.jpg';
import rhinoHeadsLydekker from './photos/anatomy/rhino-heads-lydekker.jpg';
import buffaloExterior from './photos/anatomy/buffalo-exterior.jpg';
import buffaloSkeleton from './photos/anatomy/buffalo-skeleton.jpg';
import buffaloSpoor from './photos/anatomy/buffalo-spoor.jpg';
import buffaloSpoorPlate from './photos/anatomy/buffalo-spoor-plate.jpg';
import buffaloHorns from './photos/anatomy/buffalo-horns-congo.jpg';
import hippoSkeleton from './photos/anatomy/hippo-skeleton.jpg';
import hippoSpoor from './photos/anatomy/hippo-spoor.jpg';
import hippoSpoorPlate from './photos/anatomy/hippo-spoor-plate.jpg';
import hippoExternal from './photos/anatomy/hippo-external.jpg';
import hippoKidneys from './photos/anatomy/hippo-kidneys.jpg';
import hippoStomach from './photos/anatomy/hippo-stomach.jpg';
import hippoGordonStomach from './photos/anatomy/hippo-gordon-stomach.jpg';
import hippoJawsGordon from './photos/anatomy/hippo-jaws-gordon.jpg';
import hippoStomachBuffonExt from './photos/anatomy/hippo-stomach-buffon-ext.jpg';
import hippoSkinExudate from './photos/anatomy/hippo-skin-exudate.png';
import hippoHeartWang from './photos/anatomy/hippo-heart-wang.jpg';
import crocodileLungsHeart from './photos/anatomy/crocodile-lungs-heart.jpg';
import crocodileSkeleton from './photos/anatomy/crocodile-skeleton.jpg';
import crocodileSpoorPlate from './photos/anatomy/crocodile-spoor-plate.jpg';
import crocodileViscera from './photos/anatomy/crocodile-viscera-geoffroy.jpg';
import crocodileExternal from './photos/anatomy/crocodile-external.jpg';

import cheetahSkeleton from './photos/anatomy/cheetah-skeleton.jpg';
import wildebeestSkeleton from './photos/anatomy/wildebeest-skeleton.jpg';
import wildebeestSkullAlbojubatus from './photos/anatomy/white-bearded-wildebeest-skull-1898.jpg';

import chimpanzeeSkeleton from './photos/anatomy/chimpanzee-skeleton.jpg';
import elandSkeleton from './photos/anatomy/eland-skeleton.jpg';
import elandSkull1895 from './photos/anatomy/eland-skull-1895.jpg';

import zebraGrevySkeleton from './photos/anatomy/zebra-skeleton.jpg';
import kuduSkeleton from './photos/anatomy/kudu-skeleton.jpg';
import impalaSkeleton from './photos/anatomy/impala-skeleton.jpg';
import gemsbokSkeleton from './photos/anatomy/gemsbok-skeleton.jpg';
import sableSkeleton from './photos/anatomy/sable-skeleton.jpg';

import ostrichSkeleton from './photos/anatomy/ostrich-skeleton-kassem.jpg';
import ostrichLung from './photos/anatomy/ostrich-lung-makanya.jpg';

import wildDogMedial from './photos/anatomy/wilddog-forelimb-medial-smith.jpg';
import wildDogLateral from './photos/anatomy/wilddog-forelimb-lateral-smith.jpg';

import ostrichScapulo from './photos/anatomy/ostrich-scapulocoracoid-kassem.jpg';
import ostrichWing from './photos/anatomy/ostrich-wing-kassem.jpg';
import ostrichPelvis from './photos/anatomy/ostrich-pelvis-kassem.jpg';
import ostrichTarso from './photos/anatomy/ostrich-tarsometatarsus-kassem.jpg';
import ostrichPedal from './photos/anatomy/ostrich-pedal-digits-kassem.jpg';

import wildDogEye from './photos/anatomy/wilddog-eye-orbit-fig1.jpg';
import wildDogOrbit from './photos/anatomy/wilddog-orbit-skull-fig5.jpg';
import aardvarkLimb from './photos/anatomy/aardvark-limb-bones-legendre.jpg';
import aardvarkEye from './photos/anatomy/aardvark-eye-peichl.jpg';
import lemurSubVentral from './photos/anatomy/lemur-catta-sublingua-ventral-pastor.jpg';
import lemurSubHisto from './photos/anatomy/lemur-catta-sublingua-histology-pastor.jpg';

import hyenaSkull from './photos/anatomy/spotted-hyena-skull-stegmann.jpg';

import baboonPalm from './photos/anatomy/papio-anubis-palmaris-types-landfald.jpg';
import baboonForearm from './photos/anatomy/papio-anubis-forearm-palmar-landfald.jpg';
import zebraND from './photos/anatomy/plains-zebra-nasal-diverticulum-jang.jpg';
import porcupineMRI from './photos/anatomy/crested-porcupine-head-mri-morales-bordon.jpg';

import nakedMoleratMuscles from './photos/anatomy/naked-mole-rat-masticatory-cox.jpg';

import suricataSkull from './photos/anatomy/suricata-skull-wiesbaden.jpg';
import mandrillSkull from './photos/anatomy/mandrill-skull-wiesbaden.jpg';
import hyraxSkeleton from './photos/anatomy/rock-hyrax-skeleton-cliff.jpg';

import latimeriaXray from './photos/anatomy/latimeria-xray-raredon.jpg';

import pythonSkull from './photos/anatomy/african-rock-python-skull-gadow-1911.jpg';

import wildcatSkull from './photos/anatomy/african-wildcat-skull-wiesbaden.jpg';

import xenopusDigestive from './photos/anatomy/xenopus-laevis-dissection-digestive-dbcls.jpg';
import xenopusFemale from './photos/anatomy/xenopus-laevis-dissection-female-dbcls.jpg';
import xenopusMale from './photos/anatomy/xenopus-laevis-dissection-male-dbcls.jpg';

import mongooseSkel from './photos/anatomy/egyptian-mongoose-skeleton-blainville.jpg';
import civetSkelBlainville from './photos/anatomy/african-civet-skeleton-blainville.jpg';
import aardwolfSkelBlainville from './photos/anatomy/aardwolf-skeleton-blainville.jpg';
import indriSkelBlainville from './photos/anatomy/indri-skeleton-blainville.jpg';
import zebraSkullBlainville from './photos/anatomy/mountain-zebra-skull-blainville.jpg';
import pangolinSkullBack from './photos/anatomy/pangolin-skull-wiesbaden-back.jpg';
import pangolinSkullSide from './photos/anatomy/pangolin-skull-wiesbaden-side.jpg';
import duikerSkullWiesbaden from './photos/anatomy/yellow-backed-duiker-skull-wiesbaden.jpg';
import polecatSkullWiesbaden from './photos/anatomy/striped-polecat-skull-wiesbaden.jpg';
import hedgehogSkullWiesbaden from './photos/anatomy/four-toed-hedgehog-skull-wiesbaden.jpg';
import pouchedRatSkullWiesbaden from './photos/anatomy/gambian-pouched-rat-skull-wiesbaden.jpg';
import capeHareSkullWiesbaden from './photos/anatomy/cape-hare-skull-wiesbaden.jpg';
import redRiverHogSkullSide from './photos/anatomy/red-river-hog-skull-wiesbaden-side.jpg';
import redRiverHogSkullUnderside from './photos/anatomy/red-river-hog-skull-wiesbaden-underside.jpg';
import sunSquirrelSkullSide from './photos/anatomy/gambian-sun-squirrel-skull-wiesbaden-side.jpg';
import sunSquirrelSkullUnderside from './photos/anatomy/gambian-sun-squirrel-skull-wiesbaden-underside.jpg';
import glossyIbisSkeletonCoimbra from './photos/anatomy/glossy-ibis-skeleton-coimbra.jpg';
import klipspringerSkullAuckland from './photos/anatomy/klipspringer-skull-auckland.jpg';
import kusimanseSkullSide from './photos/anatomy/kusimanse-skull-wiesbaden-side.jpg';
import kusimanseSkullUnderside from './photos/anatomy/kusimanse-skull-wiesbaden-underside.jpg';
import lesserJerboaSkeletonParis from './photos/anatomy/lesser-jerboa-skeleton-paris.jpg';
import spermWhaleSkeletonSingapore from './photos/anatomy/sperm-whale-skeleton-singapore.jpg';
import longTailedPangolinSkeleton from './photos/anatomy/long-tailed-pangolin-skeleton-cambridge.jpg';
import dibatagSkullPzsl from './photos/anatomy/dibatag-skull-pzsl-1891.jpg';
import hyraxSkullGray from './photos/anatomy/hyrax-skull-gray-1873.png';
import bonoboSkull1 from './photos/anatomy/bonobo-skull-replica-tervuren-1.jpg';
import bonoboSkull2 from './photos/anatomy/bonobo-skull-replica-tervuren-2.jpg';
import anatImg1 from './photos/anatomy/black-backed-jackal-skeleton-polyoutis.jpg';
import anatImg2 from './photos/anatomy/banded-mongoose-skeleton-polyoutis.jpg';
import anatImg3 from './photos/anatomy/senegal-bushbaby-skeleton-somma.jpg';
import anatImg4 from './photos/anatomy/african-manatee-skeleton-azuma.jpg';
import anatImg5 from './photos/anatomy/african-manatee-skull-azuma.jpg';
import anatImg6 from './photos/anatomy/african-forest-elephant-skull-ji-elle.jpg';
import anatImg7 from './photos/anatomy/marabou-stork-skeleton-rvc.jpg';

import ostrichSkel from './photos/anatomy/somali-ostrich-skeleton-gnm.jpg';
import macaqueSkull from './photos/anatomy/barbary-macaque-skull-brain-gervais.png';

import anatImgW42x1 from './photos/anatomy/bat-eared-fox-skeleton-blainville.jpg';
import anatImgW42x2 from './photos/anatomy/bat-eared-fox-skull-mwnh.jpg';

import anatImgW43x1 from './photos/anatomy/fossa-skull-descouens.jpg';
import anatImgW43x2 from './photos/anatomy/helmeted-guineafowl-skulls-mav-usp.jpg';
import anatImgW43x3 from './photos/anatomy/common-warthog-skull-lateral-mwnh.jpg';
import anatImgW43x4 from './photos/anatomy/common-warthog-skull-anterior-mwnh.jpg';

import anatImgW44x1 from './photos/anatomy/aye-aye-skeleton-amnh.jpg';
import anatImgW44x2 from './photos/anatomy/secretarybird-skeleton-darmstadt.jpg';
import anatImgW44x3 from './photos/anatomy/secretarybird-skeleton-eyton-plate.jpg';

import gazLeptoSkull from './photos/anatomy/gazella-leptoceros-skull-osborn.png';
import gazLeptoHorns from './photos/anatomy/gazella-leptoceros-horns-osborn.png';
import lodersGazelleSkull1898 from './photos/anatomy/loders-gazelle-skull-1898.jpg';
import gerenukSkull1898 from './photos/anatomy/gerenuk-skull-1898.jpg';
import topiSkull1898 from './photos/anatomy/topi-skull-1898.jpg';
import oribiSkull1898 from './photos/anatomy/oribi-skull-1898.jpg';
import waterbuckSkull1898 from './photos/anatomy/waterbuck-skull-1898.jpg';
import yellowBackedDuikerSkull1898 from './photos/anatomy/yellow-backed-duiker-skull-1898.jpg';
import egWeaselSkull from './photos/anatomy/egyptian-weasel-skull-osborn.png';
import ruppFoxSkull from './photos/anatomy/ruppells-fox-skull-osborn.png';

import wolfSkullO from './photos/anatomy/egyptian-wolf-skull-osborn.png';
import fennecSkullO from './photos/anatomy/fennec-skull-osborn.png';
import genetSkullO from './photos/anatomy/common-genet-skull-osborn.png';
import hyaenaSkullO from './photos/anatomy/striped-hyaena-skull-osborn.png';
import caracalSkullO from './photos/anatomy/caracal-skull-osborn.png';
import jungleCatSkullO from './photos/anatomy/jungle-cat-skull-osborn.png';
import sandCatSkullO from './photos/anatomy/sand-cat-skull-osborn.png';
import dorcasSkullO from './photos/anatomy/dorcas-skull-osborn.png';
import blackRatSkullO from './photos/anatomy/black-rat-skull-osborn.png';
import brownRatSkullO from './photos/anatomy/brown-rat-skull-osborn.png';
import redFoxSkullO from './photos/anatomy/red-fox-skull-osborn.png';
import saharanPolecatSkullO from './photos/anatomy/saharan-polecat-skull-osborn.png';
import cheetahSkelBlainville from './photos/anatomy/cheetah-skeleton-blainville.jpg';
import hyaenaSkelBlainville from './photos/anatomy/striped-hyaena-skeleton-blainville.jpg';
import porcupineSkelPander from './photos/anatomy/crested-porcupine-skeleton-pander.jpg';
import zebraSkelBlainville from './photos/anatomy/plains-zebra-skeleton-blainville.jpg';
import lemurSkelBuffon from './photos/anatomy/lemur-skeleton-buffon-1782.jpg';
import xenSkullDorsal from './photos/anatomy/xenopus-skull-dorsal-gilchrist.jpg';
import xenSkullVentral from './photos/anatomy/xenopus-skull-ventral-gilchrist.jpg';
import xenSkullSide from './photos/anatomy/xenopus-skull-side-gilchrist.jpg';
import nakedMoleRatSkull from './photos/anatomy/naked-mole-rat-skull-cox-faulkes.jpg';
import papioSkullsNHM from './photos/anatomy/papio-skulls-nhm-denes.jpg';
import frogGoliathSkeleton from './photos/anatomy/frog-goliath-skeleton.jpg';
import capeRatelSkeletonMnhn from './photos/anatomy/cape-ratel-skeleton-mnhn.jpg';
import shoebillSkullNaturalis from './photos/anatomy/shoebill-skull-naturalis.jpg';
import parrotSkeletonMeyer from './photos/anatomy/parrot-skeleton-meyer.jpg';
import craneSkullMeyer from './photos/anatomy/crane-skull-meyer.jpg';
import springhareSkeletonOsteology from './photos/anatomy/springhare-skeleton-osteology.jpg';
import humpbackSkeletonFortJesus from './photos/anatomy/humpback-skeleton-fortjesus.jpg';
import bottlenoseSkullSlovenia from './photos/anatomy/bottlenose-skull-slovenia.jpg';
import penguinSkeletonOsteology from './photos/anatomy/african-penguin-skeleton-osteology.jpg';
import blueDuikerSkeletonOsteology from './photos/anatomy/blue-duiker-skeleton-osteology.jpg';
import oceanSunfishSkeletonVienna from './photos/anatomy/ocean-sunfish-skeleton-vienna.jpg';
import greenTurtleSkullAuckland from './photos/anatomy/green-turtle-skull-auckland.jpg';
import colobusGuerezaSkullRuppell from './photos/anatomy/colobus-guereza-skull-ruppell-1835.png';
import clawlessOtterSkullWiesbaden from './photos/anatomy/clawless-otter-skull-wiesbaden.jpg';
import drillSkullWiesbaden from './photos/anatomy/drill-skull-wiesbaden.jpg';
import gorillaSkullMuseeL from './photos/anatomy/gorilla-skull-musee-l.jpg';
import blackFootedCatSkullPzsl from './photos/anatomy/black-footed-cat-skull-pzsl-1907.jpg';
import loggerheadSkullCedarKey from './photos/anatomy/loggerhead-skull-cedar-key.jpg';
import taillessTenrecSkullDobson from './photos/anatomy/tailless-tenrec-skull-dobson-1883.jpg';
import nileTilapiaSkeletonGrant from './photos/anatomy/nile-tilapia-skeleton-grant-museum.jpg';
import speckledMousebirdSkeletonIbis from './photos/anatomy/speckled-mousebird-skeleton-ibis-1872.jpg';
import greatWhitePelicanSkeletonPisa from './photos/anatomy/great-white-pelican-skeleton-pisa.jpg';
import kirksDikDikSkull1890 from './photos/anatomy/kirks-dik-dik-skull-1890.jpg';
import bushbuckSkull1894 from './photos/anatomy/bushbuck-skull-1894.jpg';
import commonDuikerSkull1894 from './photos/anatomy/common-duiker-skull-1894.jpg';
import blackFrontedDuikerSkull1894 from './photos/anatomy/black-fronted-duiker-skull-1894.jpg';
import redFlankedDuikerSkull1894 from './photos/anatomy/red-flanked-duiker-skull-1894.jpg';
import maxwellsDuikerSkull1894 from './photos/anatomy/maxwells-duiker-skull-1894.jpg';
import crownedDuikerSkull1894 from './photos/anatomy/crowned-duiker-skull-1894.jpg';

export type AnatLabel = { x: number; y: number; ar: string; la: string; tx?: number; ty?: number };
export type AnatFigure = { img: string; cap: string; credit: string; lic: string; src: string; labels?: AnatLabel[] };
export type AnatState = 'ok' | 'partial' | 'pending';
export type AnatStatusItem = { state: AnatState; note: string };
export type SpeciesAnatomy = {
  status: { skeleton: AnatStatusItem; internal: AnatStatusItem; external: AnatStatusItem; tracks: AnatStatusItem };
  figures: AnatFigure[];
  signs: string[];
  refs: { label: string; href: string }[];
};

const L = (x: number, y: number, ar: string, la: string, tx?: number, ty?: number): AnatLabel => ({ x, y, ar, la, tx, ty });
const S = (state: AnatState, note: string): AnatStatusItem => ({ state, note });

export const anatomy: Record<string, SpeciesAnatomy> = {
  'Atelerix albiventris': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر شبه جانبي من تصوير متحف فيسبادن، لا هيكل كامل، ومعها بطاقة عند حدّ الإطار مقطوعة وغير واضحة، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: hedgehogSkullWiesbaden,
        cap: 'جمجمة القنفذ الأفريقي رباعي الأصابع في منظر شبه جانبي، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 316، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ويظهر فيها: خطم قصير، وأسنان مدببة كثيرة، وتجويف عيني واسع، وقوس وجني كامل، وفك سفلي متين. وإلى يسار الجمجمة طرف بطاقة تظهر خارج عمق الميدان ومقطوعة عند حدّ الإطار، فلا تُقرأ، والتسمية هنا من سجل المتحف لا منها. ولا مقياس مرسوم في الصورة. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 1841 بكسل عرضًا و1233 بكسل ارتفاعًا، وهذه النسخة 1200 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Atelerix_albiventris_02_MWNH_316.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Atelerix_albiventris_02_MWNH_316.jpg' },
    ],
  },
  'Cricetomys gambianus': {
    status: {
      skeleton: S('partial', 'الجمجمة من أسفل والفك السفلي منفصلًا، لا هيكل كامل، وخلفهما بطاقة مسطرة مطبوعة للقياس لكن أرقامها غير مقروءة، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: pouchedRatSkullWiesbaden,
        cap: 'جمجمة الجرذ الكيسي العملاق من أسفل (منظر حنكي) والفك السفلي منفصلًا إلى يمينها، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 266، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ويظهر فيها: صفوف الأضراس في الفك العلوي والسفلي، والحنك، وفتحات قاعدة القحف، ومقدمة القواطع. وخلف العظمتين بطاقة بيضاء مطبوعة بعلامات مسطرة دقيقة، وهي مقياس تصوير، لكن أرقامها غير مقروءة في هذه النسخة فلا نُعطي بها قياسًا. ولا تسمية مطبوعة على العظام، والتسمية من سجل المتحف. والصورة لعينة متحفية محضّرة، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1200 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Cricetomys_gambianus_02_MWNH_266.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Cricetomys_gambianus_02_MWNH_266.jpg' },
    ],
  },
  'Lepus capensis': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي من تصوير متحف فيسبادن، لا هيكل كامل، ومعها بطاقة مطبوعة صغيرة معظمها محجوب خلف الفك السفلي، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: capeHareSkullWiesbaden,
        cap: 'جمجمة القواع الصحراوي في منظر جانبي، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 674، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ويظهر فيها: قحف مستدير مرتفع، وتجويف عيني واسع، وقوس وجني رفيع، وقواطع أمامية، وصفوف أضراس عالية التاج، وفك سفلي طويل. وأسفل الفك بطاقة مطبوعة صغيرة يظهر طرفها الأبيض فقط، ومعظمها محجوب خلف العظم فلا تُقرأ، والتسمية هنا من سجل المتحف. ولا مقياس مرسوم في الصورة. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1200 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Lepus_capensis_02_MWNH_674.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Lepus_capensis_02_MWNH_674.jpg' },
    ],
  },
  'Heliosciurus gambianus': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظرين جانبي وسفلي من تصوير متحف فيسبادن، لا هيكل كامل، وخلفها بطاقة مسطرة بلا أرقام مقروءة، ولا مقياس مرسوم على العظم، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: sunSquirrelSkullSide,
        cap: 'جمجمة سنجاب الشمس الغامبي في منظر جانبي، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 275، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ويظهر فيها: قحف مستدير، وخطم قصير، وقواطع أمامية منحنية، وتجويف عيني واسع نسبيًا، وقوس وجني رفيع، وفك سفلي نحيل، وهي سمات جمجمة القوارض. ولا توجد بطاقة مطبوعة على العظم ولا مقياس مرسوم في هذه الصورة، فالتسمية هنا من سجل المتحف نفسه لا من كتابة في الإطار. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Heliosciurus_gambianus_02_MWNH_275.jpg',
      },
      {
        img: sunSquirrelSkullUnderside,
        cap: 'الجمجمة نفسها من أسفل (منظر حنكي) والفك السفلي منفصلًا إلى يمينها، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 275، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ويظهر فيها: الحنك، وصفوف الأضراس في الفك العلوي، وفتحات قاعدة القحف، ومؤخرة الفك السفلي. وخلف العظمتين بطاقة بيضاء مسطرة بعلامات دقيقة، وهي مقياس تصوير، لكن أرقامها لا تُقرأ في هذه النسخة، وعليها كتابة يدوية معظمها محجوب خلف الجمجمة، فلا نعتمد عليها في التسمية ولا نُعطي بها قياسًا. والتسمية من سجل المتحف. والصورة لعينة متحفية محضّرة، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Heliosciurus_gambianus_03_MWNH_275.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الجمجمة، منظر جانبي، على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Heliosciurus_gambianus_02_MWNH_275.jpg' },
      { label: 'صورة الجمجمة، منظر سفلي، على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Heliosciurus_gambianus_03_MWNH_275.jpg' },
    ],
  },
  'Potamochoerus porcus': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظرين جانبي وسفلي من تصوير متحف فيسبادن، لا هيكل كامل، وبلا بطاقة مطبوعة داخل الصورة وبلا مقياس مرسوم، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: redRiverHogSkullSide,
        cap: 'جمجمة الخنزير النهري الأحمر في منظر جانبي، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 737، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ويظهر فيها: خطم طويل، وأنياب علوية وسفلية بارزة تنحني إلى أعلى، وتجويف عيني صغير نسبيًا، وقوس وجني متين، وصفوف أضراس عالية التاج، وفك سفلي طويل. ولا توجد بطاقة مطبوعة داخل الإطار ولا مقياس مرسوم، فالتسمية هنا من سجل المتحف نفسه لا من كتابة في الصورة. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Potamochoerus_porcus_02_MWNH_737.JPG',
      },
      {
        img: redRiverHogSkullUnderside,
        cap: 'الجمجمة نفسها من أسفل (منظر حنكي) والفك السفلي في موضعه، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 737، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ويظهر فيها: الحنك، وصفوف الأضراس في الفكين، والقواطع الأمامية، وفتحات قاعدة القحف، ومؤخرة الفك السفلي بعظمها السميك. ولا بطاقة مطبوعة ولا مقياس مرسوم في هذه الصورة أيضًا، والتسمية من سجل المتحف. والصورة لعينة متحفية محضّرة، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Potamochoerus_porcus_03_MWNH_737.JPG',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الجمجمة، منظر جانبي، على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Potamochoerus_porcus_02_MWNH_737.JPG' },
      { label: 'صورة الجمجمة، منظر سفلي، على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Potamochoerus_porcus_03_MWNH_737.JPG' },
    ],
  },
  'Plegadis falcinellus': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل مركّب في متحف العلوم بجامعة كويمبرا، وبطاقته المطبوعة تحمل الاسم العلمي ورقم العينة، ولا مقياس مرسوم في الصورة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: glossyIbisSkeletonCoimbra,
        cap: 'هيكل عظمي كامل مركّب لأبي منجل اللامع واقفًا على قاعدة خشبية سوداء، عينة من متحف العلوم بجامعة كويمبرا (Museu da Ciência da Universidade de Coimbra)، وعلى قاعدتها بطاقة مطبوعة تقرأ: Íbis-preta Glossy ibis، ثم Plegadis falcinellus (Linnaeus, 1766)، ثم Esqueleto Skeleton، ثم رقم العينة MCUC.ZOO.0004596. والبطاقة صغيرة في الصورة فلا تُقرأ عند حجم النشر، ونقلناها من الملف بالدقة الأصلية. ويظهر في الهيكل: منقار طويل منحنٍ إلى أسفل، وسلسلة فقرات رقبة طويلة، وعظم صدر بجرافه، وأضلاع، وعظم عضد رفيع، ورسغان طويلان، وأصابع منتشرة على القاعدة. وإلى يسار الإطار جزء من عينة أخرى مقطوعة عند الحد، وبطاقتها تسمّي طائرًا من جنس Numenius، فلا ننسبها إلى هذا النوع. ولا مقياس مرسوم في الصورة، فالحجم النسبي هنا غير مقيس. والصورة لعينة متحفية محضّرة لا لطائر حي، والأصل 3648 بكسل عرضًا و5472 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Daderot', lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Plegadis_falcinellus_skeleton_-_Museu_da_Ci%C3%AAncia_da_Universidade_de_Coimbra_-_University_of_Coimbra_-_Coimbra,_Portugal_-_DSC09213.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الهيكل على ويكيميديا كومنز (CC0)', href: 'https://commons.wikimedia.org/wiki/File:Plegadis_falcinellus_skeleton_-_Museu_da_Ci%C3%AAncia_da_Universidade_de_Coimbra_-_University_of_Coimbra_-_Coimbra,_Portugal_-_DSC09213.jpg' },
    ],
  },
  'Oreotragus oreotragus': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي من تصوير متحف أوكلاند، لا هيكل كامل، وبلا بطاقة مطبوعة داخل الإطار وبلا مقياس مرسوم، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: klipspringerSkullAuckland,
        cap: 'جمجمة الكلب الصخري في منظر جانبي على خلفية بيضاء، عينة من مجموعة متحف أوكلاند (Auckland Museum, Tāmaki Paenga Hira) برقم الجرد LM362، صوّرها المتحف ونشرها على ويكيميديا كومنز. ولا توجد بطاقة مطبوعة داخل الإطار ولا مقياس مرسوم، فالتسمية هنا من سجل المتحف نفسه الذي يذكر الاسم العلمي Oreotragus oreotragus ورقم الجرد، لا من كتابة في الصورة. ويظهر فيها: قحف مستدير صغير، وتجويف عيني واسع، وخطم قصير، وصفوف أضراس عالية التاج، وفك سفلي متين، وخيط ربط يمرّ حول العظم من بقايا التثبيت. ولا قرون في هذه العينة، إذ لا يظهر فوق القحف قرن ولا قاعدة قرن، فلا نُثبت لها قرنًا. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 8688 بكسل عرضًا و5792 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Auckland Museum', lic: 'CC BY 2.0',
        src: 'https://commons.wikimedia.org/wiki/File:Oreotragus_oreotragus_(48724450273).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الجمجمة على ويكيميديا كومنز (CC BY 2.0)', href: 'https://commons.wikimedia.org/wiki/File:Oreotragus_oreotragus_(48724450273).jpg' },
    ],
  },
  'Crossarchus obscurus': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظرين جانبي وسفلي من تصوير متحف فيسبادن، لا هيكل كامل، وبطاقة ورقية بخط اليد ملقاة بجوار العظم لا تُقرأ، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: kusimanseSkullSide,
        cap: 'جمجمة الكوسيمانس الشائع في منظر جانبي، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 223، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ويظهر فيها: قحف مستدير، وخطم قصير مدبب، وقواطع وأنياب صغيرة، وتجويف عيني متوسط، وقوس وجني رفيع، وصفوف أضراس حادة، وفك سفلي نحيل. وإلى يمين العظم بطاقة ورقية قديمة مكتوبة بخط اليد ملقاة على السطح، أطرافها خارج عمق الميدان فلا تُقرأ، والتسمية هنا من سجل المتحف لا منها. ولا مقياس مرسوم في الصورة. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Crossarchus_obscurus_02_MWNH_223.jpg',
      },
      {
        img: kusimanseSkullUnderside,
        cap: 'الجمجمة نفسها من أسفل (منظر حنكي)، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 223، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ويظهر فيها: الحنك، وصفوف الأضراس في الفك العلوي، وفتحات قاعدة القحف، ومؤخرة الفك السفلي. وخلفها بطاقة بيضاء مطبوعة بعلامات مسطرة دقيقة، وهي مقياس تصوير، لكن أرقامها غير مقروءة في هذه النسخة فلا نُعطي بها قياسًا. ولا تسمية مطبوعة على العظم، والتسمية من سجل المتحف. والصورة لعينة متحفية محضّرة، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Crossarchus_obscurus_03_MWNH_223.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الجمجمة، منظر جانبي، على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Crossarchus_obscurus_02_MWNH_223.jpg' },
      { label: 'صورة الجمجمة، منظر سفلي، على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Crossarchus_obscurus_03_MWNH_223.jpg' },
    ],
  },
  'Jaculus jaculus': {
    status: {
      skeleton: S('partial', 'هيكل عظمي مركّب يظهر من مقدّمة الحيوان فقط والنصف الخلفي خارج الإطار، وبلا بطاقة مطبوعة داخل الصورة وبلا مقياس مرسوم، والتسمية من سجل مجموعة الجامعة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: lesserJerboaSkeletonParis,
        cap: 'هيكل عظمي مركّب لليربوع المصري الصغير من مقدّمته: الجمجمة والعنق والقفص الصدري والساق الأمامية، والنصف الخلفي من الحيوان خارج الإطار إلى اليمين. عينة من مجموعة علم الحيوان بجامعة بيير وماري كوري في باريس (Collection de Zoologie de l\'Université Pierre et Marie Curie)، صوّرها Thesupermat سنة 2016. ويظهر فيها: قحف كبير مستدير، وتجويف عيني واسع، وقواطع أمامية طويلة، وتضخّم واضح في عظام الأذن وهو ما يميّز اليربوع، وفقرات عنق قصيرة، وأضلاع دقيقة، وأصابع أمامية طويلة رفيعة. ولا توجد بطاقة مطبوعة داخل الإطار ولا مقياس مرسوم، فالتسمية هنا من سجل المجموعة الذي يذكر الاسم العلمي ونوع العينة (هيكل مركّب)، لا من كتابة في الصورة. والصورة لعينة محضّرة لا لحيوان حي، والأصل 5760 بكسل عرضًا و3840 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Thesupermat', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Paris_-_Universit%C3%A9_Pierre-et-Marie-Curie_-_Squelette_-_Jaculus_jaculus_-_2016_-_008.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الهيكل على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Paris_-_Universit%C3%A9_Pierre-et-Marie-Curie_-_Squelette_-_Jaculus_jaculus_-_2016_-_008.jpg' },
    ],
  },
  'Physeter macrocephalus': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل مركّب في متحف لي كونغ تشيان للتاريخ الطبيعي بسنغافورة، وعنوان البطاقة المطبوعة على القاعدة مقروء أما سطراها الصغيران فغير مقروءين، ولا مقياس مرسوم في الصورة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: spermWhaleSkeletonSingapore,
        cap: 'هيكل عظمي كامل مركّب لحوت العنبر معلّق فوق قاعدة عرض في قاعة متحف لي كونغ تشيان للتاريخ الطبيعي (Lee Kong Chian Natural History Museum) بسنغافورة، صوّره محين رياد. وعلى القاعدة بطاقة مطبوعة عنوانها الكبير «Skeleton of Sperm Whale» مقروء في الصورة، أما السطران الصغيران تحته فغير مقروءين في هذه النسخة، والاسم العلمي وتاريخ العينة مأخوذان من سجل المتحف المنشور مع الصورة: أنثى طولها 10.6 متر، وُجدت ميتة طافية قبالة جزيرة جورونغ في 10 يوليو 2015. ويظهر في الهيكل: قحف ضخم مقعّر من الأمام، وفك سفلي طويل بأسنان مخروطية، وأضلاع منحنية، وعظم كتف عريض، وسلسلة فقرات طويلة تمتد إلى الذيل. وإلى يمين الإطار زائر يلتقط صورة، وفي الخلفية خزائن عينات أخرى، فالصورة لقاعة متحف لا لعينة معزولة. ولا مقياس مرسوم في الصورة، فالنسبة هنا غير مقيسة. والصورة لعينة متحفية محضّرة لا لحوت حي، والأصل 4000 بكسل عرضًا و2667 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Moheen Reeyad', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Skeleton_of_Sperm_Whale_(Physeter_macrocephalus),_Lee_Kong_Chian_Natural_History_Museum_(105036).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الهيكل على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Skeleton_of_Sperm_Whale_(Physeter_macrocephalus),_Lee_Kong_Chian_Natural_History_Museum_(105036).jpg' },
    ],
  },
  'Phataginus tetradactyla': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل مركّب في متحف علم الحيوان بجامعة كامبريدج، وبطاقة العرض المطبوعة تحمل الاسم العلمي، ولا مقياس مرسوم في الصورة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: longTailedPangolinSkeleton,
        cap: 'هيكل عظمي كامل مركّب لآكل النمل الحرشفي طويل الذيل في قاعة متحف علم الحيوان بجامعة كامبريدج (University Museum of Zoology, Cambridge)، صوّرته إيموكي دينيش سنة 2018. وأمام العينة لوحة مطبوعة كبيرة تقرأ «Pangolins: Pholiodta» بالتهجئة المطبوعة نفسها، وإلى يمينها بطاقة نوع مطبوعة يظهر عليها الاسم العلمي Phataginus tetradactyla، وكلتاهما صغيرة في الصورة فلا تُقرآن عند حجم النشر، ونقلناهما من الملف بالدقة الأصلية. ويظهر في الهيكل: ذيل طويل جدًا بعدد فقرات كبير، وقفص صدري مضغوط، وأطراف أمامية بمخالب قوية، وجمجمة صغيرة مستطيلة بلا أسنان ظاهرة. وفي أعلى يسار الإطار جزء من عينة أخرى في القاعة، وبطاقتها تسمّي حيوان الفوسا، فلا ننسبها إلى هذا النوع. ولا مقياس مرسوم في الصورة. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 4488 بكسل عرضًا و2992 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Emőke Dénes', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Em_-_Phataginus_tetradactyla_-_1.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الهيكل على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Em_-_Phataginus_tetradactyla_-_1.jpg' },
    ],
  },
  'Ammodorcas clarkei': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في رسم مطبوع بمنظرين من لوحة 1891، لا هيكل كامل، والملف مقصوص على الرسم فلا تسمية مطبوعة داخل الصورة، والتسمية من عنوان اللوحة في المجلة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: dibatagSkullPzsl,
        cap: 'رسم لجمجمة الديباتاغ في منظرين: أحدهما جانبي والآخر من أعلى، بقلم جوزيف سميت، من لوحة في Proceedings of the Zoological Society of London لسنة 1891. ويظهر فيها: قرنان طويلان منحنيان إلى الخلف وعليهما تضليع واضح، وتجويف عيني كبير، وخطم طويل، وصفوف أضراس، وفك سفلي طويل، مع رسم من أعلى يبيّن القحف والخطم واتجاه القرنين. والملف مقصوص على الرسم نفسه، فلا تسمية مطبوعة ولا رقم لوحة داخل الصورة، والتسمية هنا من عنوان اللوحة في المجلة كما هو مسجّل في سجل الملف، ولم يُضف إلى الرسم شيء. والرسم بلا مقياس، والأصل 874 بكسل عرضًا و1272 بكسل ارتفاعًا فقط، فالتفصيل يضعف عند التكبير.',
        credit: 'Joseph Smit, Proceedings of the Zoological Society of London 1891', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Ammodorcas_clarkei_skull_1891.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'الرسم على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Ammodorcas_clarkei_skull_1891.jpg' },
    ],
  },
  'Heterohyrax brucei': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في رسم مطبوع من لوحة في فهرس المتحف البريطاني 1873، لا هيكل كامل، والملف مقصوص على الرسم فلا تسمية مطبوعة داخل الصورة، والتسمية من فهرس المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: hyraxSkullGray,
        cap: 'رسم لجمجمة الوبر أصفر البقعة في منظر جانبي، بقلم جورج فورد وكارل غريسباخ، من اللوحة رقم 10 في Hand-list of the edentate, thick-skinned and ruminant mammals in the British Museum (لندن، 1873)، وهو فهرس المتحف البريطاني نفسه. ويظهر فيها: قحف مستدير، وتجويف عيني واسع، وقوس وجني متين، وقواطع علوية، وصفوف أضراس، وفك سفلي عميق. والملف مقصوص على الرسم، فلا تسمية مطبوعة ولا رقم لوحة داخل الصورة، والتسمية هنا من فهرس المتحف كما هو مسجّل في سجل الملف، ولم يُضف إلى الرسم شيء. والرسم بلا مقياس، والأصل 2391 بكسل عرضًا و1746 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'George Ford & Carl Griesbach, British Museum hand-list 1873', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Skull_of_Heterohyrax_brucei_1873.png',
      },
    ],
    signs: [],
    refs: [
      { label: 'الرسم على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Skull_of_Heterohyrax_brucei_1873.png' },
    ],
  },
  'Cephalophus silvicultor': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي من تصوير متحف فيسبادن، لا هيكل كامل، وبلا بطاقة مطبوعة داخل الصورة وبلا مقياس مرسوم، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: duikerSkullWiesbaden,
        cap: 'جمجمة ديكر أصفر الظهر في منظر جانبي، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 751، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ولا بطاقة مطبوعة داخل الصورة ولا مقياس مرسوم، فالتسمية هنا من سجل المتحف نفسه لا من كتابة في الإطار. ويظهر فيها: قرن واحد قصير أسود في مقدمة الرأس، وتجويف عيني واسع، وصفوف أضراس عالية التاج، وفك سفلي طويل بزاوية واضحة. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1200 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Cephalophus_silvicultor_02_MWNH_751.jpg',
      },
      {
        img: yellowBackedDuikerSkull1898,
        cap: 'جمجمة بفكها السفلي وقرنيها من منظر جانبي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الأول، ص 128، والشكل المطبوع فوقه رقمه «Fig. 16». والعنوان المطبوع تحت النقش: «Skull of Cephalophus sylvicultrix, ad. (P. Z. S. 1865, p. 205.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1865، ص 205، والعينة بالغة (ad.). والكتاب يطبع اسم النوع «sylvicultrix» بخلاف الإملاء المعتمد اليوم «silvicultor»، وهو اختلاف إملائي لا انقسام تصنيفي: قاعدة بيانات الثدييات تحمل Cephalophus silvicultor (Afzelius, 1815)، والاسم الأصلي الذي وصفه به أفزيليوس هو Antilope silvicultrix، فالجنس نفسه والاسم نفسه بروايتين. ويظهر في النقش: الجمجمة كاملة بفكها السفلي وأسنان الفكين، والقرنان القصيران المنحنيان إلى الخلف، ومحجر العين الكبير، وعلى يمين النقش حرفا النقّاش «R.». والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار، ولا يذكر النقش جنس العينة.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 1, p. 128, fig. 16 (after P. Z. S. 1865, p. 205)', lic: 'ملك عام',
        src: 'https://archive.org/details/bookofantelopes21scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Cephalophus_silvicultor_02_MWNH_751.jpg' },
      { label: 'كتاب الظباء، المجلد الأول، ص 128: الديكر أصفر الظهر (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes21scla' },
      { label: 'قاعدة بيانات الثدييات: Cephalophus silvicultor', href: 'https://www.mammaldiversity.org/taxon/1006225/' },
    ],
  },
  'Ictonyx striatus': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي من تصوير متحف فيسبادن، لا هيكل كامل، ومعها بطاقة ورقية قديمة بخط اليد مقطوعة الطرف فلا تُقرأ كاملة، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: polecatSkullWiesbaden,
        cap: 'جمجمة الظربان المخطط في منظر جانبي، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 120، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ويظهر فيها: أنياب أمامية بارزة، وأضراس حادة، وقحف صغير مستدير، وفك سفلي نحيل. وإلى يمين الجمجمة بطاقة ورقية قديمة مربوطة بخيط، مكتوبة بخط اليد، وطرفها الأيمن خارج الإطار، فلا تُقرأ كاملة ولا تصلح وحدها أساسًا للتسمية، والتسمية هنا من سجل المتحف. ولا مقياس مرسوم في الصورة. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1200 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Ictonyx_striatus_02_MWNH_120.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Ictonyx_striatus_02_MWNH_120.jpg' },
    ],
  },
  'Smutsia temminckii': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظرين من تصوير متحف فيسبادن، لا هيكل كامل، وبلا بطاقة مطبوعة داخل الصورة وبلا مقياس مرسوم، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: pangolinSkullSide,
        cap: 'جمجمة آكل النمل الحرشفي في منظر جانبي، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 719، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف سنة 2011. والاسم في سجل المتحف هو Manis temminckii، وهو الاسم القديم للنوع الذي تحمله هذه البطاقة اليوم Smutsia temminckii. ولا توجد بطاقة مطبوعة داخل الصورة ولا مقياس مرسوم، فالتسمية هنا من سجل المتحف نفسه لا من كتابة في الإطار. ويظهر فيها ما يميز النوع: خطم طويل مستدق، وانعدام الأسنان كما هو حال آكلات النمل الحرشفي، وقحف صغير، وقوس وجني بارز، وفك سفلي نحيل. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1920 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden (2011)', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Manis_temmincki_02_MWNH_719.JPG',
      },
      {
        img: pangolinSkullBack,
        cap: 'الجمجمة نفسها في منظر من الخلف، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 719، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف سنة 2011. والاسم في سجل المتحف هو Manis temminckii، وهو الاسم القديم للنوع الذي تحمله هذه البطاقة اليوم Smutsia temminckii. ولا توجد بطاقة مطبوعة داخل الصورة ولا مقياس مرسوم، فالتسمية هنا من سجل المتحف نفسه لا من كتابة في الإطار. ويظهر فيه القحف المستدير وفتحته الخلفية الكبيرة وما حولها من عظام القاعدة، وهي موضع اتصال العمود الفقري بالجمجمة. ولا مقياس في هذه الصورة أيضًا، فالنسبة بين الحجمين هنا غير مقيسة.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden (2011)', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Manis_temmincki_01_MWNH_719.JPG',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الجمجمة، منظر جانبي، على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Manis_temmincki_02_MWNH_719.JPG' },
      { label: 'صورة الجمجمة، منظر خلفي، على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Manis_temmincki_01_MWNH_719.JPG' },
    ],
  },
  'Indri indri': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل في رسم جانبي واحد من أطلس بلانفيل (1839-1864)، بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم، والأصل صغير الحجم (752 بكسل عرضًا)'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: indriSkelBlainville,
        cap: 'هيكل عظمي كامل للإندري في منظر جانبي، رسم حجري (ليثوغراف) لهنري ماري دوكروتاي دو بلانفيل (Blainville) من كتابه «وصف مصوَّر مقارن لهيكل وأسنان الثدييات الحديثة والأحفورية»، بين 1839 و1864. والرسم مقتطع من اللوحة فليس فيه عنوان مطبوع، والتسمية هنا من عنوان اللوحة في الكتاب كما يسجّله ملف المصدر (وصف الملف: Indri skeleton)، لا من كتابة داخل الصورة. والرسم بلا تسميات على العظام ولا مقياس مرسوم، ولم نضف إليه شيئًا. ويظهر فيه ما يميز الإندري: أطراف خلفية أطول بكثير من الأمامية، وأصابع طويلة، وذيل قصير جدًا، وجمجمة مستديرة. والأصل صغير: 752 بكسل عرضًا و482 بكسل ارتفاعًا فقط، فهو واضح في حدود الرسم ولا يحتمل التكبير، والتفاصيل الدقيقة تضيع عند عرضه بحجم أكبر.',
        credit: 'H.-M. Ducrotay de Blainville (1839–1864)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Indri_indri).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Indri_indri).jpg' },
    ],
  },
  'Equus zebra': {
    status: {
      skeleton: S('partial', 'الجمجمة والفك السفلي فقط في رسم من أطلس بلانفيل (1839-1864)، لا هيكل كامل، وبلا تسميات مطبوعة على العظام وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: zebraSkullBlainville,
        cap: 'جمجمة زبرا الجبل في منظر جانبي، والفك السفلي مرسوم منفصلًا أسفلها، رسم حجري (ليثوغراف) لهنري ماري دوكروتاي دو بلانفيل (Blainville) من كتابه «وصف مصوَّر مقارن لهيكل وأسنان الثدييات الحديثة والأحفورية»، بين 1839 و1864. والرسم مقتطع من اللوحة فليس فيه عنوان مطبوع، والتسمية هنا من عنوان اللوحة في الكتاب كما يسجّله ملف المصدر (وصف الملف: Mountain zebra skull)، لا من كتابة داخل الصورة. والرسم بلا تسميات على العظام ولا مقياس مرسوم، ولم نضف إليه شيئًا. ويظهر فيه ما يميز الخيليات: قحف طويل بخطم ممتد، وتجويف عيني كبير في موضعه الخلفي، وصفوف أسنان عالية التاج، وفك سفلي بفرع صاعد عالٍ. والجمجمة وحدها لا هيكل كامل، وهذه البطاقة تقول ذلك. والأصل 896 بكسل عرضًا و740 بكسل ارتفاعًا، فالتفاصيل تُقرأ عند العرض الطبيعي وتضعف عند التكبير.',
        credit: 'H.-M. Ducrotay de Blainville (1839–1864)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Equus_zebra_skull).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Equus_zebra_skull).jpg' },
    ],
  },
  'Civettictis civetta': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل في رسم جانبي واحد من أطلس بلانفيل (1839-1864)، بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: civetSkelBlainville,
        cap: 'هيكل عظمي كامل للزباد الأفريقي في منظر جانبي، رسم حجري (ليثوغراف) لهنري ماري دوكروتاي دو بلانفيل (Blainville) من كتابه «وصف مصوَّر مقارن لهيكل وأسنان الثدييات الحديثة والأحفورية»، بين 1839 و1864. والرسم مقتطع من اللوحة فليس فيه عنوان مطبوع، والتسمية هنا من عنوان اللوحة في الكتاب كما يسجّله ملف المصدر (وصف الملف: African civet skeleton)، لا من كتابة داخل الصورة. والرسم بلا تسميات على العظام ولا مقياس مرسوم، ولم نضف إليه شيئًا. ويظهر فيه ما يميز الزباد: جمجمة بخطم طويل، وذيل طويل بعدد كبير من الفقرات، وأضلاع دقيقة، وأطراف أمامية وخلفية بخمسة أصابع. والأصل 3168 بكسل عرضًا و1060 بكسل ارتفاعًا، وهذه النسخة 1920 بكسل عرضًا، فالتفاصيل الصغيرة تُقرأ عند التكبير.',
        credit: 'H.-M. Ducrotay de Blainville (1839–1864)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Civettictis_civetta).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Civettictis_civetta).jpg' },
    ],
  },
  'Proteles cristata': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل في رسم جانبي واحد من أطلس بلانفيل (1839-1864)، بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: aardwolfSkelBlainville,
        cap: 'هيكل عظمي كامل لذئب الأرض في منظر جانبي، رسم حجري (ليثوغراف) لهنري ماري دوكروتاي دو بلانفيل (Blainville) من كتابه «وصف مصوَّر مقارن لهيكل وأسنان الثدييات الحديثة والأحفورية»، بين 1839 و1864. والرسم مقتطع من اللوحة فليس فيه عنوان مطبوع، والتسمية هنا من عنوان اللوحة في الكتاب كما يسجّله ملف المصدر (وصف الملف: Aardwolf skeleton)، لا من كتابة داخل الصورة. والرسم بلا تسميات على العظام ولا مقياس مرسوم، ولم نضف إليه شيئًا. ويظهر فيه ما يميزه عن الضباع الكبيرة: جمجمة أقصر وأضخم نسبيًا وفكّان بأسنان صغيرة، وذيل طويل، وأطراف أمامية قوية. والأصل 2008 بكسل عرضًا و1260 بكسل ارتفاعًا، وهذه النسخة 1920 بكسل عرضًا، فالتفاصيل الصغيرة تُقرأ عند التكبير.',
        credit: 'H.-M. Ducrotay de Blainville (1839–1864)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Proteles_cristata).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Proteles_cristata).jpg' },
    ],
  },
  'Megaptera novaeangliae': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل مركَّب ومعروض تحت مظلّة في موقع تاريخي، ولوحة المتحف الوطنية في الصورة تحمل اسم الحيوان، وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: humpbackSkeletonFortJesus,
        cap: 'هيكل عظمي مركَّب لحوت أحدب معروض في العراء تحت مظلّة من صفيح خلف سياج شبكي، ويسمّي رافع الصورة الموقع حصن يسوع (Fort Jesus) في مومباسا. وإلى يمين الهيكل لوحة مطبوعة من «National Museums of Kenya» عنوانها «THE HUMPBACK WHALE»، تقول إن هذا ذكر صغير بطول 48 قدمًا (نحو 14.6 مترًا) جرفته المياه ميتًا إلى شاطئ خليج Ungwana في Kipini بمقاطعة نهر تانا نحو يونيو 1992، وإن عمره يُقدَّر بنحو 15 إلى 24 سنة، وإن جسمه سُحب تسع ساعات ثم شُرِّح وأُزيلت أنسجته اللينة قبل أن تُنقل عظامه لتُركَّب. واللوحة تعطي الاسم الشائع فقط ولا تطبع الاسم العلمي، والاسم العلمي في البطاقة هو الاسم المعتمد لهذا النوع. ويظهر في الصورة العمود الفقري والأضلاع والفكّان الطويلان من زاوية مائلة، ويحجب السقف وأعمدة المظلّة والسياج أجزاءً من الهيكل، ويظهر زوّار وشجرة في الإطار. ولا مقياس مرسوم في الصورة، ونص اللوحة غير مقروء عند حجم الصورة المنشورة، وإنما قرأناه في الملف الأصلي بالحجم الكامل ونقلناه هنا.',
        credit: 'Bahnfrend (2025)',
        lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Megaptera_novaeangliae_skeleton_at_Fort_Jesus,_2025_(01).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Megaptera_novaeangliae_skeleton_at_Fort_Jesus,_2025_(01).jpg' },
    ],
  },
  'Tursiops truncatus': {
    status: {
      skeleton: S('partial', 'جمجمة فقط في منظر من أعلى داخل خزانة زجاجية، لا هيكل كامل، وبطاقة المتحف في الصورة تسمّي الحيوان بالاسم الشائع السلوفيني وتذكر المتحف، وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: bottlenoseSkullSlovenia,
        cap: 'جمجمة دلفين قاروري الأنف في منظر من أعلى داخل خزانة عرض زجاجية، وأسفلها بطاقة مطبوعة تقرأ «Lobanja velike pliskavke / iz zbirke Prirodoslovnega muzeja» أي «جمجمة الدلفين الكبير / من مجموعة متحف التاريخ الطبيعي»، والبطاقة تعطي الاسم الشائع بالسلوفينية واسم المتحف ولا تطبع الاسم العلمي ولا تذكر المدينة، ويسمّي رافع الصورة المتحف في ليوبليانا. والاسم العلمي في البطاقة هو الاسم المعتمد لهذا النوع. وهذه الجمجمة وحدها لا هيكل كامل، والبطاقة تقول ذلك. ويظهر فيها: قحف عريض، وتجويفا العين على الجانبين، والمنقار الطويل الممتد إلى الأمام، وصفوف الأسنان في الفكّين، وفتحة الأنف أعلى القحف. ولا تسميات على العظام ولا مقياس، والصورة داخل خزانة فتنعكس عليها الإضاءة، ونص البطاقة غير مقروء عند حجم الصورة المنشورة، وإنما قرأناه في الملف الأصلي بالحجم الكامل ونقلناه هنا.',
        credit: 'Eleassar (2013)',
        lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Tursiops_truncatus_(skull)_(1).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Tursiops_truncatus_(skull)_(1).jpg' },
    ],
  },
  'Balearica pavonina': {
    status: {
      skeleton: S('partial', 'لوحة مطبوعة من القرن التاسع عشر لجمجمة وفك سفلي في أربعة أوجه، لا هيكل كامل، واسم النوع مطبوع أسفل اللوحة، وبلا تسميات على العظام وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: craneSkullMeyer,
        cap: 'جمجمة الكركي الأسود المتوّج وفكها السفلي في أربعة أوجه، لوحة مطبوعة من «Abbildungen von Vogel-Skeletten» لـ A. B. Meyer (بين 1879 و1888). والاسم مطبوع أسفل اللوحة: «Balearica pavonina (L.). Schädel.» أي «جمجمة»، وعنوان العمل أعلى اليسار ورقم اللوحة «Tafel CXI» أعلى اليمين، فالتسمية من اللوحة نفسها. واللوحة تعرض الشكل 1 من الجانب و1a للفك السفلي وحده، و2 من الأعلى و2a للفك من الأعلى، و3 من الأسفل و3a للفك من الأسفل، و4 منظر خلفي للقحف؛ وأرقام الأشكال مطبوعة تحت كل شكل. ويظهر فيها: منقار طويل مدبَّب، وتجويف عين واسع، وقحف مستدير، وفرعا فك سفلي طويلان رفيعان يلتقيان في مقدمة الفك. وهذه صورة الجمجمة وحدها لا هيكل كامل، والبطاقة تقول ذلك. ولا تسميات مطبوعة على العظام ولا مقياس مرسوم، واللوحة مطبوعة لا صورة فوتوغرافية.',
        credit: 'A. B. Meyer، Abbildungen von Vogel-Skeletten (1879-1888)',
        lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Abbildungen_von_Vogel-Skeletten_(Tafel_CXI)_(6981823719).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'اللوحة على ويكيميديا كومنز (ملك عام)', href: 'https://commons.wikimedia.org/wiki/File:Abbildungen_von_Vogel-Skeletten_(Tafel_CXI)_(6981823719).jpg' },
    ],
  },
  'Pedetes capensis': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل محضَّر ومعلَّق في ديوراما عرض، وبطاقة المتحف المطبوعة في الصورة تحمل الاسم الشائع والاسم العلمي، وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: springhareSkeletonOsteology,
        cap: 'هيكل عظمي كامل لأرنب الربيع محضَّر ومعلَّق في وضع قفز داخل ديوراما في متحف «SKELETONS: Museum of Osteology» بحسب بطاقة المتحف الظاهرة في الصورة. والبطاقة المطبوعة تقرأ «Springhare — Pedetes capensis» وتحتها نص تعريفي قصير، فالتسمية من بطاقة المتحف نفسها لا من اسم الملف، والبطاقة مقروءة عند حجم الصورة المنشورة. ويظهر في الهيكل: جمجمة بقواطع أمامية كبيرة، وعمود فقري يمتد إلى ذيل طويل، وأضلاع، وحوض، وطرفان خلفيان طويلان قويان، وطرفان أماميان قصيران. ويظهر حوله نبات صناعي وصخور، وفي أسفل الإطار جزء من جماجم معروضة في القسم نفسه وليست من هذه العينة. ولا مقياس في الصورة.',
        credit: 'SkeletonsRCool (2023)',
        lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Springhare_Skeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Springhare_Skeleton.jpg' },
    ],
  },
  'Psittacus erithacus': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل في لوحة مطبوعة من القرن التاسع عشر، واسم النوع مطبوع أسفل اللوحة، وبلا تسميات مطبوعة على العظام وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: parrotSkeletonMeyer,
        cap: 'هيكل عظمي كامل للببغاء الرمادي الأفريقي، لوحة مطبوعة من «Abbildungen von Vogel-Skeletten» لـ A. B. Meyer (بين 1879 و1888). والاسم العلمي مطبوع أسفل اللوحة كما يلي: «Psittacus erithacus (L.)»، وعنوان العمل مطبوع أعلى اليسار ورقم اللوحة «Tafel LXV» أعلى اليمين، فالتسمية من اللوحة نفسها لا من اسم الملف. ويظهر فيها: جمجمة بمنقار كبير معقوف قوي وتجويف عين واسع، وفقرات عنقية منحنية، وترقوة على شكل حرف V، وقص بعارضة عظمية عريضة، وأضلاع، وحوض، وعظام الجناح بعضد وكعبرة وزند ومشط ينتهي بإصبع بمخلب، وطرف خلفي قوي بأصابع اثنتين إلى الأمام واثنتين إلى الخلف. واللوحة ترسم الجذع مركَّبًا والجناح الأيسر والساق اليسرى منفصلين إلى جانبه. ولا تسميات مطبوعة على العظام ولا مقياس مرسوم، وهي لوحة مطبوعة لا صورة فوتوغرافية.',
        credit: 'A. B. Meyer، Abbildungen von Vogel-Skeletten (1879-1888)',
        lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Abbildungen_von_Vogel-Skeletten_(Tafel_LXV)_(6981809951).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'اللوحة على ويكيميديا كومنز (ملك عام)', href: 'https://commons.wikimedia.org/wiki/File:Abbildungen_von_Vogel-Skeletten_(Tafel_LXV)_(6981809951).jpg' },
    ],
  },
  'Balaeniceps rex': {
    status: {
      skeleton: S('partial', 'الصورة جمجمة وفك سفلي فقط في منظر جانبي، لا هيكل كامل، وبلا مقياس مرسوم؛ ولا تسمية مطبوعة مقروءة في الصورة، والتسمية من سجل متحف Naturalis Biodiversity Center ورقم العينة فيه'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: shoebillSkullNaturalis,
        cap: 'جمجمة أبو مركوب مع فكها السفلي في منظر جانبي على خلفية سوداء، من مجموعة متحف Naturalis Biodiversity Center في لايدن. وهذه صورة الجمجمة وحدها لا هيكل كامل، مع أن اسم الملف يصفها بأنها «skeleton (whole)»، والبطاقة تقول ذلك صراحة. ولا تحمل الصورة تسمية مطبوعة مقروءة، والتسمية تأتي من سجل المتحف ورقم العينة ZMA.AVES.26542 ومن وصف الملف، لا من نص مطبوع في الصورة. ويظهر فيها: منقار ضخم عميق بطرف معقوف نازل إلى أسفل، وغمد قرني داكن يغطي سطح المنقار العلوي، وفتحة أنفية شريطية طويلة على جانب المنقار، وصندوق قحف كبير بتجويف عين واسع، وقوس وجني وقاعدة فك، وفك سفلي كامل، وخيط ربط رفيع ملتف حول القحف من تركيب المتحف. ولا مقياس في الصورة.',
        credit: 'Huub Veldhuijzen van Zanten / Naturalis Biodiversity Center',
        lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Naturalis_Biodiversity_Center_-_ZMA.AVES.26542_-_Balaeniceps_rex_Gould,_1850_-_Balaenicipitidae_-_skeleton_(whole)_specimen.jpeg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Naturalis_Biodiversity_Center_-_ZMA.AVES.26542_-_Balaeniceps_rex_Gould,_1850_-_Balaenicipitidae_-_skeleton_(whole)_specimen.jpeg' },
    ],
  },
  'Mellivora capensis': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل لعينة محضَّرة معروضة في متحف التاريخ الطبيعي بباريس، وبطاقتها المطبوعة تحمل الاسم العلمي ورقم القيد، وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: capeRatelSkeletonMnhn,
        cap: 'هيكل عظمي كامل لغرير العسل (الراتل) في منظر جانبي، محضَّر ومعلَّق في خزانة عرض بقاعة التشريح المقارن في متحف التاريخ الطبيعي بباريس. وبطاقة المتحف المطبوعة ظاهرة أسفل الصورة وتقرأ «MUSÉUM D’HISTOIRE NATURELLE — ANATOMIE COMPARÉE — Ratel du Cap — Mellivora capensis Desmarest — A-3.413»، فالتسمية ورقم القيد من بطاقة المتحف نفسها لا من اسم الملف. والبطاقة تطبع اسم النوع منسوبًا إلى Desmarest، بينما المرجع الشائع اليوم ينسبه إلى Schreber (1776)، وهذه ملاحظة على صيغة البطاقة لا على العينة. ويظهر في الهيكل: جمجمة مستطيلة بفك سفلي قوي وأنياب بارزة، وعمود فقري بأضلاع، ولوح كتف، وطرفان أماميان، وحوض، وطرفان خلفيان، وفقرات ذيل. ويظهر حامل معدني يدعم القفص الصدري والحوض، وانعكاسات زجاج الخزانة على الصورة، ولا مقياس فيها. وأسفل العينة صف من جماجم غرير الهند تحمل بطاقة منفصلة تقرأ «Ratel de l’Inde»، وليست جزءًا من هذه العينة.',
        credit: 'Mariomassone (2010)',
        lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Caperatelskeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (ملك عام)', href: 'https://commons.wikimedia.org/wiki/File:Caperatelskeleton.jpg' },
    ],
  },
  'Conraua goliath': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل مجسَّم (نموذج) معلَّق أمام خلفية مرسومة في متحف، وبطاقة المتحف المطبوعة في الصورة تحمل الاسم العلمي وتنص على أنه مجسَّم، وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: frogGoliathSkeleton,
        cap: 'هيكل عظمي كامل مجسَّم (نموذج) للضفدع جالوت، معلَّق أمام خلفية مرسومة في متحف التاريخ الطبيعي بجامعة أكسفورد بحسب سجل الملف. وبطاقة المتحف المطبوعة ظاهرة في أعلى الصورة وتقرأ «Conraua goliath (Boulenger, 1906) — Goliath Frog — model of skeleton»، فالتسمية من بطاقة المتحف نفسها لا من اسم الملف، والبطاقة تنص على أنه مجسَّم لا عينة محضَّرة، خلافًا لما يسميه به المقال المصدر. ويظهر فيه: جمجمة عريضة مسطّحة بفكّين عريضين مقوَّسين وتجويفَي عين واسعين، وعمود فقري بفقرات واضحة ونواتئ مستعرضة، ولوحان عظميان عريضان مسطّحان على جانبَي العمود، وطرف أمامي بعظم ساعد واحد ملتحم وأربعة أصابع حرة، وطرف خلفي بثلاثة مقاطع طويلة: عظم الفخذ، ثم قصبة وشظية ملتحمتان، ثم عظام كاحل مطوَّلة تشكّل مقطعًا إضافيًا، وأصابع طويلة. ولا مقياس في الصورة، ويظهر فيها حامل معدني ومسامير تثبيت خلف العمود الفقري. ويذكر المقال المصدر أن عضد هذه العينة مثقوب بثقبة، وأن هذه السمة لا تظهر باطراد في هذا النوع؛ ولم أتبيّن الثقبة في هذه الصورة.',
        credit: 'Mike Taylor وآخرون (حقل المؤلف في سجل الملف: Taylor وWedel وNaish)',
        lic: 'CC BY 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Goliath_frog_skeleton.jpeg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Goliath_frog_skeleton.jpeg' },
      { label: 'المقال المصدر: Hyperossified megafrogs of the Oxford University Museum of Natural History (SVPOW، 2012)', href: 'http://svpow.com/2012/09/25/hyperossified-megafrogs-of-the-oxford-university-museum-of-natural-history/' },
    ],
  },
  'Terathopius ecaudatus': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل لعينة محضّرة معلَّقة على غصن في متحف، وبطاقة المعرض ظاهرة في الصورة، بلا تسميات مطبوعة على العظام وبلا مقياس'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: bateleurSkeleton,
        cap: 'هيكل عظمي كامل للنسر البهلواني محضّر ومعلَّق على غصن في متحف علم العظام (Museum of Osteology) بحسب وصف الملف. وبطاقة المعرض ظاهرة في أسفل الصورة وتقرأ «Bateleur Eagle»، والسطر الذي تحتها يحمل الاسم العلمي لكن أوراق النبات تغطي بعض حروفه، وما يظهر منه يوافق Terathopius ecaudatus؛ فالتسمية من بطاقة المتحف الظاهرة في الصورة لا من اسم الملف. ويظهر فيها: جمجمة بمنقار معقوف طرفه القرني الداكن، وفقرة عنقية متصلة، وترقوة، وقص بغضروف وعارضة، وأضلاع، وعظام الجناح كاملة بعضد وكعبرة وزند ومشط، وحوض، وطرف خلفي بمخالب قوية. ولا تسميات مطبوعة على العظام ولا مقياس في الصورة، وأوراق نبات تحجب أسفل الساقين.',
        credit: 'Polyoutis (2014)', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Bateleur_Eagle_skeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Bateleur_Eagle_skeleton.jpg' },
    ],
  },
  'Chamaeleo chamaeleon': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل في رسم جانبي واحد ملوّن من القرن التاسع عشر، بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: chameleonSkeletonDumeril,
        cap: 'هيكل عظمي كامل للحرباء الشائعة في منظر جانبي، نقش يدوي ملوّن من «Erpétologie générale, ou, Histoire naturelle complète des reptiles» لـ Duméril وBibron (باريس، 1834-1854). الصورة نفسها لا تحمل اسمًا مطبوعًا ولا تسميات على العظام ولا مقياسًا مرسومًا؛ والتسمية بالنوع من سجل الصورة في الطبعة الرقمية للكتاب، لا من نص مطبوع داخل اللوحة. ويظهر فيها: خوذة عالية في مؤخرة الجمجمة، وعمود فقري بأسنة عصبية مرتفعة، وأضلاع، وأطراف بأصابع طويلة ذات مخالب، وذيل طويل ملتف إلى حلزون. وهي نقش لا صورة فوتوغرافية.',
        credit: 'Duméril & Bibron، Erpétologie générale (1834-1854)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Erp%C3%A9tologie_g%C3%A9n%C3%A9rale,_ou,_Histoire_naturelle_compl%C3%A8te_des_reptiles_(Chamaeleo_chamaeleon_skeleton).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'اللوحة على ويكيميديا كومنز (ملك عام)', href: 'https://commons.wikimedia.org/wiki/File:Erp%C3%A9tologie_g%C3%A9n%C3%A9rale,_ou,_Histoire_naturelle_compl%C3%A8te_des_reptiles_(Chamaeleo_chamaeleon_skeleton).jpg' },
    ],
  },
  'Papio ursinus': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل في رسم جانبي واحد من 1911، بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم، والأصل 723×545 بكسل فالتفاصيل الصغيرة لا تُقرأ عند التكبير'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: chacmaSkeleton1911,
        cap: 'هيكل عظمي كامل للرباح الشاسما في منظر جانبي، رسم بالحبر من مقالة «Primates» في موسوعة بريتانيكا (الطبعة 11، 1911، المجلد 22، ص 325، الشكل 2). الصورة نفسها لا تحمل عنوانًا مطبوعًا، والتسمية من عنوان الشكل المطبوع في الكتاب كما نقله سجل الملف: «Skeleton of Chacma Baboon (Papio porcarius), showing the great relative length of the facial part of the Skull»؛ و«Papio porcarius» اسم قديم يسرده GBIF مرادفًا، والاسم المستخدم في البطاقة Papio ursinus. ويظهر في الرسم ما يصفه العنوان: الجزء الوجهي من الجمجمة طويل نسبيًا، مع ناب بارز، وعمود فقري ينتهي بذيل طويل، وأضلاع، وأطراف أمامية وخلفية بأصابع طويلة. ولا تسميات على العظام ولا مقياس مرسوم، ودقة الأصل 723×545 بكسل فقط.',
        credit: 'موسوعة بريتانيكا، الطبعة 11 (1911)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:EB1911_Primates_-_Skeleton_of_Chacma_Baboon.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'لوحة 1911 على ويكيميديا كومنز (ملك عام)', href: 'https://commons.wikimedia.org/wiki/File:EB1911_Primates_-_Skeleton_of_Chacma_Baboon.jpg' },
      { label: 'GBIF: Papio porcarius مرادف', href: 'https://www.gbif.org/species/8650485' },
    ],
  },
  'Dugong dugon': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل في رسم جانبي واحد من 1895 بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم، ومعه صورة متحفية لجزء من هيكل محضّر تحمل بطاقة المتحف نفسها'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثر تغذيته على أعشاب البحر، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: dugongSkeleton1895,
        cap: 'هيكل عظمي كامل للأطوم في منظر جانبي، رسم بالحبر من كتاب «Traité de zoologie médicale et agricole» لـ L. J. A. Railliet (باريس 1895، ص 1101)، والتسمية من عنوان الشكل في الكتاب كما نقله ملف المصدر. الرسم بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم، ودقته محدودة: الأصل 841×287 بكسل، فالتفاصيل الصغيرة لا تُقرأ عند التكبير. ويظهر فيه ما يميز الأطوم: جمجمة بخطم منحدر، وعمود فقري يمتد إلى ذيل طويل، وأضلاع، وطرف أمامي واحد على كل جانب، ولا أطراف خلفية.',
        credit: 'L. J. A. Railliet (1895)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Skeleton_of_Dugong_dugon(Raillet).jpg',
      },
      {
        img: dugongSkeletonMuseum,
        cap: 'جزء من هيكل أطوم محضّر معلَّق في متحف التاريخ الطبيعي في غوتنبرغ (Göteborgs Naturhistoriska Museum): الجمجمة والرقبة والقفص الصدري والطرف الأمامي، وبقية الجسم خارج الإطار. وبطاقة المتحف ظاهرة في الصورة وتقرأ «Dugong. Halicore dugong Erxleb.» مع مياه شرق آسيا ورقم 1907-1145، أي أن المتحف يسجّلها بالاسم القديم Halicore dugong ويقول إنها اشتُريت من J. Umlauff سنة 1907. الصورة بلا مقياس وبلا تسميات مطبوعة على العظام، والتسمية هنا من بطاقة المتحف نفسها لا من المصوّر. وهي صورة فوتوغرافية لعينة حقيقية لا رسم.',
        credit: 'Gunnar Creutz (2015)', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Dugong_dugon_(skeleton)_at_G%C3%B6teborgs_Naturhistoriska_Museum_7976.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'رسم الهيكل 1895 على ويكيميديا كومنز (ملك عام)', href: 'https://commons.wikimedia.org/wiki/File:Skeleton_of_Dugong_dugon(Raillet).jpg' },
      { label: 'صورة عينة متحف غوتنبرغ على كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Dugong_dugon_(skeleton)_at_G%C3%B6teborgs_Naturhistoriska_Museum_7976.jpg' },
    ],
  },
  'Bitis gabonica': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل محضّر لثعبان واحد، منظر واحد من الجانب، بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم في الصورة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثر زحفه، فلا ننسب إليه أثرًا'),
    },
    figures: [
      {
        img: bitisSkeleton,
        cap: 'هيكل عظمي كامل محضّر لأفعى الغابون، مصوَّر على قماش أسود. الجمجمة ظاهرة بفكيها مفتوحين، وفي الفك العلوي النابان الطويلان، وفي الفكين صفوف من أسنان صغيرة. العمود الفقري يمتد في انثناءات، وعلى جانبيه أضلاع على معظم طول الجسم، ولا أطراف كما في كل الثعابين. الصورة لا تحمل تسميات مطبوعة على العظام ولا مقياسًا مرسومًا، ووصف الملف لا يذكر طول العينة ولا اسم متحف ولا رقم عينة، فالتسمية بالنوع من كاتب الملف لا من بطاقة متحف. وهي صورة فوتوغرافية لهيكل محضّر لا رسم تشريحي.',
        credit: 'Stefan3345', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Bitis_gabonica_complete_skeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Bitis_gabonica_complete_skeleton.jpg' },
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Gaboon_viper' },
    ],
  },
  'Giraffa': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل واحد من منظر جانبي في نقش يعود إلى 1785، وعليه شريط تدريج مرسوم في هامش اللوحة كما يذكر سجل المتحف، ولا تسميات مطبوعة على العظام'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: giraffeSkeletonGout,
        cap: 'هيكل زرافة (Giraffa camelopardalis) كامل من منظر جانبي، نقش جيرار Gout موقّع ومؤرخ 1785 أسفل الإطار، من مجموعة متحف ريكس في أمستردام (رقم RP-T-1914-17-151). نقش قديم لا صورة فوتوغرافية، ولا تسميات مطبوعة على العظام، وفي هامش اللوحة الأيمن والأيسر شريط تدريج مرسوم يذكره سجل المتحف مع تعليق هولندي مطبوع أسفل الصورة. وعنوان الملف يسمي النوع باسمه القديم Camelopardalis giraffa، وبطاقة الحيوان في القسم تحمل اسم الجنس Giraffa لا اسم النوع الكامل، وهذا القسم معلَّق على اسم الجنس نفسه كما في البطاقة.',
        credit: 'J.F. Gout (نقش)', lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Giraffa_camelopardalis_(Giraf)_skelet,_RP-T-1914-17-151.jpg',
      },
    ],
    signs: [
      'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدم الزرافة، فلا أنسب إليها أثرًا في هذه النسخة.',
    ],
    refs: [
      { label: 'لوحة الهيكل في متحف ريكس (RP-T-1914-17-151)', href: 'https://commons.wikimedia.org/wiki/File:Giraffa_camelopardalis_(Giraf)_skelet,_RP-T-1914-17-151.jpg' },
    ],
  },
  'Alcelaphus buselaphus': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل واحد من منظر جانبي في لوحة بوفون (المجلد الثاني عشر، اللوحة التاسعة والثلاثون)، بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: hartebeestSkeletonBuffon,
        cap: 'هيكل ثيتل (Alcelaphus buselaphus) كامل من منظر جانبي على قاعدة، واللوحة تحمل عنوانها المطبوع «Squelette de Bubale» ولا تسمي النوع علميًا؛ والتعريف به مأخوذ من تعليق مخطوط أسفل الورقة «Antilope Bubalis Pall.» ومن سجل المكتبة الذي يصفها «Antilope bubalis - skelet»، ومن كتاب بوفون «Histoire naturelle» المجلد الثاني عشر اللوحة التاسعة والثلاثون. لوحة ملونة باليد لا صورة فوتوغرافية، ولا تسميات مطبوعة على العظام ولا مقياس مرسوم.',
        credit: 'Georges-Louis Leclerc, comte de Buffon', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Antilope_bubalis_-_skelet_-_1700-1880_-_Print_-_Iconographia_Zoologica_-_Special_Collections_University_of_Amsterdam_-_UBA01_IZ21400127.tif',
      },
      {
        img: hartebeestSkullSwayne,
        cap: 'جمجمة ثيتل سوين من منظر أمامي، والنوع في تسمية اللوحة «Bubalis swaynei»، والعنوان المطبوع تحت النقش: «Skull of Bubalis swaynei. (P. Z. S. 1892, p. 99.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1892، ص 99، وقاعدة بيانات الثدييات تسند وصف النوع إلى الصفحة 98 من المجلد نفسه، وهي الصفحة التي يبدأ فيها الوصف. ويظهر في النقش: الجمجمة من الأمام بلا فك سفلي، والقرنان قريبان عند القاعدة ثم ينحنيان إلى الجانبين ويرتفع طرفاهما، وحلقات كثيفة على القرنين، وخطم طويل ضيق، وتجويفا العينين على الجانبين، وأسنان الفك العلوي ظاهرة في أسفل النقش. ولا مقياس مرسوم في الإطار، والنقش حبري لا صورة فوتوغرافية، ولا يذكر جنس العينة. وأما التعريف: «Bubalis swaynei» هو ثيتل سوين، وقاعدة بيانات الثدييات (سجل 1006131) تعدّ swaynei داخل Alcelaphus buselaphus وتذكر أنه من الصور التي اعتبرها Groves وGrubb سنة 2011 أنواعًا مستقلة، فالنقش هنا يقع على جانب النوع الواحد لا على نوع منفصل؛ والاتحاد الدولي يقيّمه منفصلًا كتحت نوع Alcelaphus buselaphus ssp. swaynei مهددًا بالانقراض بمعيار B1ab(i,ii,iii,iv)+2ab(i,ii,iii,iv) في تقييم 17 ديسمبر 2016 نُشر سنة 2017 برقم e.T809A3145291، بنحو 600 إلى 800 فرد ناضج واتجاه متناقص، باقٍ في إثيوبيا ومنقرض في الصومال.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 1, p. 24, fig. 3 (after P. Z. S. 1892, p. 99)', lic: 'ملك عام',
        src: 'https://archive.org/details/bookofantelopes21scla',
      },
    ],
    signs: [
      'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدم الثيتل، فلا أنسب إليه أثرًا في هذه النسخة.',
    ],
    refs: [
      { label: 'اللوحة في مجموعة Iconographia Zoologica، جامعة أمستردام', href: 'https://commons.wikimedia.org/wiki/File:Antilope_bubalis_-_skelet_-_1700-1880_-_Print_-_Iconographia_Zoologica_-_Special_Collections_University_of_Amsterdam_-_UBA01_IZ21400127.tif' },
      { label: 'كتاب الظباء، المجلد الأول، ص 24: ثيتل سوين (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes21scla' },
      { label: 'قاعدة بيانات الثدييات: Alcelaphus buselaphus (وفيه swaynei)', href: 'https://www.mammaldiversity.org/taxon/1006131/' },
      { label: 'تقييم الاتحاد الدولي لثيتل سوين: Alcelaphus buselaphus ssp. swaynei (2017)', href: 'https://www.iucnredlist.org/species/809/3145291' },
    ],
  },
  'Rattus rattus': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من أربعة أوجه من مرجع علمي، بلا هيكل عظمي كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: blackRatSkullO,
        cap: 'جمجمة الجرذ الأسود (Rattus rattus) من أربعة أوجه مع الفك السفلي ومقياس 1 سم، واللوحة تحمل عنوانها المطبوع «Fig. 84. Skull of Rattus rattus»، وهي رسم علمي بالحبر لا صورة فوتوغرافية، من كتاب «الثدييات البرية المعاصرة في مصر (وسيناء)» (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._84.png',
      },
    ],
    signs: [
      'الجمجمة صغيرة نحيلة والخطم مدبب، وهي صفات الجرذ الأسود في المرجع نفسه مقارنةً بالجرذ البني.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثره، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._84.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Rattus norvegicus': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من أربعة أوجه من مرجع علمي، بلا هيكل عظمي كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: brownRatSkullO,
        cap: 'جمجمة الجرذ البني (Rattus norvegicus) من أربعة أوجه مع الفك السفلي ومقياس 1 سم، واللوحة تحمل عنوانها المطبوع «Fig. 85. Skull of Rattus norvegicus»، وهي رسم علمي بالحبر لا صورة فوتوغرافية، من المرجع المصري نفسه (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._85.png',
      },
    ],
    signs: [
      'الجمجمة أكبر وأعرض من جمجمة الجرذ الأسود في المرجع نفسه، وهذا ما يعتمد عليه التفريق العظمي بينهما.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثره، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._85.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Vulpes vulpes': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من ثلاثة أوجه من مرجع علمي (جانبي وظهري وبطني) مع الفك السفلي مرسومًا منفصلًا، وعليها مقياس مرسوم مقداره 2 سم، ولا تسميات مطبوعة على العظام، ولا هيكل عظمي كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: redFoxSkullO,
        cap: 'جمجمة الثعلب الأحمر المصري، وهو عند المرجع السلالة Vulpes vulpes aegyptiaca (Sonnini, 1816) المعتمدة لمصر، من ثلاثة أوجه (جانبي وظهري وبطني) مع الفك السفلي مرسومًا منفصلًا، وعليها مقياس مرسوم مقداره 2 سم، وهي رسم علمي بالحبر لا صورة فوتوغرافية، من المرجع المصري نفسه (1980). اللوحة لا تحمل عنوانًا مطبوعًا، وقائمة لوحات المرجع تسميها «Skull of Vulpes vulpes aegyptiaca»',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._114.png',
      },
    ],
    signs: [
      'الجمجمة أطول وأكبر من جمجمة ثعلب روبل والثعلب الفنك في المرجع نفسه، والخطم أطول.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثره، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._114.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Ictonyx libycus': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من أربعة أوجه من مرجع علمي، بلا هيكل عظمي كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: saharanPolecatSkullO,
        cap: 'جمجمة فأر الخيل المخطط الصحراوي (Ictonyx libycus، واسمه في المرجع Poecilictis libyca) من أربعة أوجه مع الفك السفلي ومقياس 1 سم، وهي رسم علمي بالحبر لا صورة فوتوغرافية، من المرجع المصري نفسه (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._123.png',
      },
    ],
    signs: [
      'الجمجمة صغيرة والخطم قصير، وهي صفات النوع في المرجع نفسه.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثره، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._123.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Felis margarita': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من أربعة أوجه من مرجع علمي، بلا هيكل عظمي كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: sandCatSkullO,
        cap: 'جمجمة قط الرمال (Felis margarita) من أربعة أوجه مع الفك السفلي ومقياس 2 سم، من كتاب «الثدييات البرية المعاصرة في مصر (وسيناء)» (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._136.png',
      },
    ],
    signs: [
      'الجمجمة صغيرة ومفلطحة نسبيًا، وهي صفة قط الرمال في المرجع نفسه.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._136.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Gazella dorcas': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل واحد من منظر جانبي في لوحة بوفون (المجلد الثاني عشر، اللوحة السابعة والعشرون)، بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم، وعنوانها المطبوع «Squelette de la Gazelle» لا يسمي النوع'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: dorcasSkullO,
        cap: 'جمجمة غزال الدوركاس (Gazella dorcas) مع القرون والفك السفلي ومنظر أمامي ومقياس 5 سم، واللوحة تحمل عنوانها المطبوع «Fig. 161. Skull of Gazella dorcas»، من المرجع المصري نفسه (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._161.png',
      },
      {
        img: dorcasSkeletonBuffon,
        cap: 'هيكل غزال الدوركاس (Gazella dorcas) كامل من منظر جانبي على قاعدة، من كتاب بوفون «Histoire naturelle» المجلد الثاني عشر اللوحة السابعة والعشرون، وعنوانها المطبوع «Squelette de la Gazelle» لا يسمي النوع؛ والتعريف به مأخوذ من تعليق مخطوط أسفل الورقة «Antilope Dorcas Pall.» ومن سجل المكتبة الذي يصفها «Antilope dorcas - skelet». لوحة ملونة باليد لا صورة فوتوغرافية، ولا تسميات مطبوعة على العظام ولا مقياس مرسوم.',
        credit: 'Georges-Louis Leclerc, comte de Buffon', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Antilope_dorcas_-_skelet_-_1700-1880_-_Print_-_Iconographia_Zoologica_-_Special_Collections_University_of_Amsterdam_-_UBA01_IZ21400071.tif',
      },
    ],
    signs: [
      'القرون في اللوحة ملساء قليلة الحلقات منحنية للخلف، وهذا ما يميزها في المرجع نفسه عن قرون الغزال نحيل القرون المضلعة.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._161.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Canis lupaster': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من أربعة أوجه من مرجع علمي، بلا هيكل عظمي كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: wolfSkullO,
        cap: 'جمجمة الذئب المصري (Canis lupaster) من أربعة أوجه مع الفك السفلي ومقياس 2 سم، من كتاب «الثدييات البرية المعاصرة في مصر (وسيناء)» (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._110.png',
      },
    ],
    signs: [
      'العلامة المؤكدة في المرجع هي شكل الجمجمة وأسنانها، وهي الطريق للتفريق بينه وبين الكلب المستأنس في القياسات العظمية.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه في مصر، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._110.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Vulpes zerda': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من أربعة أوجه من مرجع علمي، بلا هيكل عظمي كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: fennecSkullO,
        cap: 'جمجمة الفنك (Vulpes zerda) من أربعة أوجه مع الفك السفلي ومقياس 2 سم، من المرجع المصري نفسه (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._120.png',
      },
    ],
    signs: [
      'الجمجمة صغيرة والعينان واسعتان في الحيوان الحيّ، وهذه الصفات ظاهرة في الشكل الخارجي لا في العظم وحده.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._120.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Genetta genetta': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من أربعة أوجه من مرجع علمي، بلا هيكل عظمي كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: genetSkullO,
        cap: 'جمجمة الزريقة الشائعة (Genetta genetta) من أربعة أوجه مع الفك السفلي ومقياس 2 سم، من المرجع المصري نفسه (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._126.png',
      },
    ],
    signs: [
      'أسنانها الحادة وعددها الظاهر في الشكل هما ما يميزها عظميًا عن ابن عرس والنمس في المرجع نفسه.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمها، فلا أنسب إليها أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._126.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Hyaena hyaena': {
    status: {
      skeleton: S('ok', 'هيكل كامل واحد (نقش بلانفيل جانبي) بلا تسميات مطبوعة وبلا مقياس مرسوم، وجمجمة من أربعة أوجه بمقياس 2 سم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: hyaenaSkelBlainville,
        cap: 'هيكل ضبع مخطط (Hyaena hyaena) كامل من منظر جانبي، نقش من كتاب بلانفيل نفسه (باريس، بين 1839 و1864). نقش قديم لا صورة فوتوغرافية، ولا مقياس مرسوم على اللوحة ولا عنوان مطبوع عليها، ووصف الملف على كومنز يسميها هيكل ضبع مخطط.',
        credit: 'Henri-Marie Ducrotay de Blainville', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Hyaena_hyaena).jpg',
      },
      {
        img: hyaenaSkullO,
        cap: 'جمجمة الضبع المخطط (Hyaena hyaena) من أربعة أوجه مع الفك السفلي ومقياس 2 سم، من المرجع المصري نفسه (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._132.png',
      },
    ],
    signs: [
      'الفك قوي والأضراس الخلفية كبيرة، وهي صفة الضباع في المرجع نفسه.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه ولا لعلاماته في البرية، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._132.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Caracal caracal': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من أربعة أوجه من مرجع علمي، بلا هيكل عظمي كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: caracalSkullO,
        cap: 'جمجمة عناق الأرض (Caracal caracal) من أربعة أوجه مع الفك السفلي ومقياس 1 سم، من المرجع المصري نفسه (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._138.png',
      },
    ],
    signs: [
      'الجمجمة قصيرة وعالية نسبيًا، وهي من صفات السنوريات الصغيرة في المرجع نفسه.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._138.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Felis chaus': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من أربعة أوجه من مرجع علمي، بلا هيكل عظمي كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل الخارجي من مصادر الصور والمراجع العامة'),
      tracks: S('pending', 'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: jungleCatSkullO,
        cap: 'جمجمة قط الأدغال (Felis chaus) من أربعة أوجه مع الفك السفلي ومقياس 2 سم، من المرجع المصري نفسه (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._134.png',
      },
    ],
    signs: [
      'حجم الجمجمة أكبر من جمجمة القط البري في المرجع نفسه، وهذا ما يعتمد عليه التفريق العظمي بينهما.',
      'لم أقرأ وصفًا منشورًا موثوقًا لأثر قدمه، فلا أنسب إليه أثرًا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._134.png' },
      { label: 'الكتاب كاملًا على أرشيف الإنترنت', href: 'https://archive.org/details/contemporaryland05osbo' },
    ],
  },
  'Gazella leptoceros': {
    status: {
      skeleton: S('partial', 'جمجمة فقط من مرجع علمي، بلا هيكل كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'الشكل العام والقرون من الشكل 157 في المرجع نفسه'),
      tracks: S('pending', 'لم أجد وصفًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: gazLeptoSkull,
        cap: 'جمجمة الغزال نحيل القرون (Gazella leptoceros) من الجانب، من كتاب «الثدييات البرية المعاصرة في مصر (وسيناء)» (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._154.png',
      },
      {
        img: gazLeptoHorns,
        cap: 'قرون الغزال نحيل القرون (أسفل) مقارنة بقرون غزال الدوركاس (أعلى)، الشكل 157 من المرجع نفسه',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._157.png',
      },
      {
        img: lodersGazelleSkull1898,
        cap: 'جمجمة بفكها السفلي وقرنها من منظر جانبي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الثالث (طُبع في مايو 1898)، ص 148، والشكل المطبوع فوقه رقمه «Fig. 68». والعنوان المطبوع تحت النقش: «Skull of Gazella leptoceros loderi, ♂. (P. Z. S. 1894, p. 471.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1894، ص 471، وقد أهدته الجمعية للكتاب. ويسمّي الكتاب هذه العينة غزال لودر، وهو الشكل الجزائري التونسي؛ ويقول نص الصفحة نفسها إن تطابق الغزال المصري (leptoceros) مع الشكل الجزائري (loderi) «ربما ليس مؤكدًا بعد تمامًا»، وإنه يبقي الشكل الجزائري «مؤقتًا» نويعًا «حتى يتبيّن أن هذه الفروق متغيّرة». وعلى التصنيف الحالي: قاعدة بيانات الثدييات تسجّل الاسمين Gazella loderi (O. Thomas, 1894) وGazella leptoceros loderi (G. M. Allen, 1939) مرادفين لنوع Gazella leptoceros، وتضع «Loder’s Gazelle» ضمن أسمائه الشائعة؛ بينما يذكر تقييم الاتحاد الدولي لسنة 2016 أن نويعين وُصفا، النمطيّ من مصر وG. l. loderi من الجزائر وتونس، وأن الحدود بين الشكلين لم تُرسم بوضوح وأن تحليل الحمض النووي مطلوب للتحقق من صلاحيتهما. فالنقش يخصّ، بهذا المعيار، عينة من الغزال نحيل القرون Gazella leptoceros، ولا حالة حفظ مستقلة له؛ وحالة النوع هي المهدد بالانقراض EN بمعيار C2a(i) في تقييم 2016. ويظهر في النقش: الجمجمة كاملة بفكها السفلي وأسنان الفكين، وقرن واحد ظاهر في هذا المنظر الجانبي، طويل نحيل بحلقات مستعرضة على طوله، وهو أصل اسم النوع. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار، والنقش يبيّن عينة ذكر (♂).',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 3, p. 148, fig. 68 (after P. Z. S. 1894, p. 471)', lic: 'ملك عام',
        src: 'https://archive.org/details/bookofantelopes318942scla',
      },
    ],
    signs: [
      'العلامة الميدانية الموثقة في المرجع هي شكل القرن ومقارنته بغزال الدوركاس: القرون أنحف وأكثر استقامة، وهذا هو أصل اسمه.',
      'لم أوثّق وصفًا لأثر قدمه ولا لعلامات أخرى في البرية، فلا أنسب إليه أثرًا لم أقرأه.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980, The contemporary land mammals of Egypt (including Sinai): skull figure', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._154.png' },
      { label: 'Osborn & Helmy 1980: horns of rhim and dorcas gazelle', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._157.png' },
      { label: 'كتاب الظباء، المجلد الثالث، ص 148: غزال لودر (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes318942scla' },
      { label: 'قاعدة بيانات الثدييات: Gazella leptoceros', href: 'https://www.mammaldiversity.org/taxon/1006151/' },
      { label: 'IUCN Red List: Gazella leptoceros (EN, assessed 2016)', href: 'https://www.iucnredlist.org/species/8972/50186909' },
    ],
  },
  'Kobus ellipsiprymnus': {
    status: {
      skeleton: S('partial', 'جمجمة بقرنيها من منظر أمامي في نقش مطبوع، وهي عينة مُجهّزة على لوحة عرض (كتاب الظباء، المجلد الثاني، ص 110)، بلا هيكل كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('pending', 'لم أضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم أجد وصفًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: waterbuckSkull1898,
        cap: 'جمجمة بقرنيها من منظر أمامي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الثاني، ص 110، والشكل المطبوع فوقه رقمه «Fig. 31». والعنوان المطبوع تحت النقش: «Skull and horns of Cobus crawshayi. (P. Z. S. 1893, p. 727.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1893، ص 727. والنقش يبيّن عينة مُجهّزة للعرض: الجمجمة بلا فك سفلي مثبّتة على لوحة، ويظهر ظلّ اللوحة خلف العظم وخطّ قاعدتها أسفله. ويسمّي الكتاب هذا الحيوان ظبي ماء كراوشاي، نسبة إلى جامعها، ويقول نص الصفحة نفسها إنه لا حلقة بيضاء على ردفه، بخلاف ظبي الماء الشائع. وعلى التصنيف الحالي: قاعدة بيانات الثدييات تسجّل «Cobus crawshayi P. L. Sclater, 1894» مرادفًا لنوع Kobus ellipsiprymnus (وكذلك Cobus defassa crawshayi Lydekker, 1908)؛ ويذكر تقييم الاتحاد الدولي لسنة 2016 (غير المهدد، تقييم 7 يناير 2016) أنه يعترف بنويعين فقط: defassa وellipsiprymnus. فالنقش يخصّ، بهذا المعيار، عينة من ظبي الماء Kobus ellipsiprymnus، وحالة النوع هي ما تحمله البطاقة. ويظهر في النقش: القرنان الطويلان الملتفان إلى الخلف ثم إلى الأعلى بحلقات مستعرضة كثيفة، والجمجمة بلا فك سفلي، ولوحة التثبيت خلفها. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار، ولا يذكر النقش جنس العينة.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 2, p. 110, fig. 31 (after P. Z. S. 1893, p. 727)', lic: 'ملك عام',
        src: 'https://archive.org/details/bookofantelopes22scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'كتاب الظباء، المجلد الثاني، ص 110: ظبي ماء كراوشاي (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes22scla' },
      { label: 'قاعدة بيانات الثدييات: Kobus ellipsiprymnus', href: 'https://www.mammaldiversity.org/taxon/1006245/' },
      { label: 'IUCN Red List: Kobus ellipsiprymnus (LC، تقييم 7 يناير 2016)', href: 'https://www.iucnredlist.org/species/11035/50189324' },
    ],
  },
  'Ourebia ourebi': {
    status: {
      skeleton: S('partial', 'جمجمة من منظر أمامي بقرنيها في نقش مطبوع (كتاب الظباء، المجلد الثاني، ص 30)، بلا هيكل كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('pending', 'لم أضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم أجد وصفًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: oribiSkull1898,
        cap: 'جمجمة بقرنيها من منظر أمامي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الثاني، ص 30، والشكل المطبوع فوقه رقمه «Fig. 24». والعنوان المطبوع تحت النقش: «Skull of Ourebia haggardi, ♂.» بلا سطر مصدر تحته، بخلاف أكثر أشكال الكتاب. ويقول نص الصفحة نفسها إن توماس أسّس على هذه العينات نوعًا جديدًا: ثلاث جماجم وصلت سنة 1887 من السيد ج. ج. هاغارد، وكان إذ ذاك نائب القنصل البريطاني في لامو، فسمّاه باسم جامعها، وهو «التاية» عند أهل السواحيلية هناك. وعلى التصنيف الحالي: قاعدة بيانات الثدييات تسجّل «Neotragus Haggardi O. Thomas, 1895» مرادفًا لنوع Ourebia ourebi؛ ويذكر تقييم الاتحاد الدولي لسنة 2016 (غير المهدد، تقييم 7 يناير 2016) أن أوريبي هاغارد (O. o. haggardi) نويع معزول جغرافيًا في ساحل كينيا وجنوب الصومال، ومتميّز بوضوح في الحجم واللون عن بقية الأوريبي. فالنقش يخصّ، بهذا المعيار، عينة من الأوريبي Ourebia ourebi، وحالة النوع هي ما تحمله البطاقة. ويظهر في النقش: الجمجمة من الأمام بلا فك سفلي، والقرنان الطويلان شبه المستقيمين بحلقات مستعرضة، والدرزات وسطح الوجه العظمي. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار، والنقش يبيّن عينة ذكر (♂).',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 2, p. 30, fig. 24', lic: 'ملك عام',
        src: 'https://archive.org/details/bookofantelopes22scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'كتاب الظباء، المجلد الثاني، ص 30: الأوريبي (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes22scla' },
      { label: 'قاعدة بيانات الثدييات: Ourebia ourebi', href: 'https://www.mammaldiversity.org/taxon/1006169/' },
      { label: 'IUCN Red List: Ourebia ourebi (LC، تقييم 7 يناير 2016)', href: 'https://www.iucnredlist.org/species/15730/50192202' },
    ],
  },
  'Damaliscus lunatus jimela': {
    status: {
      skeleton: S('partial', 'جمجمة من منظر أمامي بقرنيها في نقش مطبوع (كتاب الظباء، المجلد الأول، ص 69)، بلا هيكل كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('pending', 'لم أضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم أجد وصفًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: topiSkull1898,
        cap: 'جمجمة بقرنيها من منظر أمامي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الأول، ص 69، والشكل المطبوع فوقه رقمه «Fig. 9». والعنوان المطبوع تحت النقش: «Skull of Damaliscus jimela, from Lamu. (P. Z. S. 1890, p. 356.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1890، ص 356، والعينة من لامو على الساحل الكيني. والكتاب يعدّ هذا الحيوان نوعًا قائمًا بذاته ويسميه «Damaliscus jimela»، ويضع الشكل في فصل «THE TOPI» على الصفحة نفسها. وعلى التصنيف الحالي: قاعدة بيانات الثدييات تضمّ jimela إلى نوع Damaliscus lunatus، وتذكر في ملاحظاتها التصنيفية أن أشكالًا منها eurus وjimela وkorrigum وselousi وsuperstes وtiang وtopi وugandae عدّها غروفز وغراب سنة 2011 أنواعًا مستقلة، وهي لا تتبع ذلك؛ بينما يقيّم الاتحاد الدولي هذا النويع تقييمًا مستقلًا باسم Damaliscus lunatus ssp. jimela ويصنفه مهددًا بخطر الانقراض بمعيار A4bcd (تقييم 2 أغسطس 2016، نُشر 2017)، وهو ما تحمله بطاقة التوبي. ويظهر في النقش: الجمجمة من الأمام بلا فك سفلي، والقرنان الطويلان المنحنيان إلى الخلف بحلقات مستعرضة واضحة، والدرز بين عظمي الأنف، وسطح الوجه العظمي. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار، ولا يذكر النقش جنس العينة.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 1, p. 69, fig. 9 (after P. Z. S. 1890, p. 356)', lic: 'ملك عام',
        src: 'https://archive.org/details/bookofantelopes21scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'كتاب الظباء، المجلد الأول، ص 69: التوبي (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes21scla' },
      { label: 'قاعدة بيانات الثدييات: Damaliscus lunatus', href: 'https://www.mammaldiversity.org/taxon/1006135/' },
      { label: 'IUCN Red List: Damaliscus lunatus ssp. jimela (VU، تقييم 2016، نُشر 2017)', href: 'https://www.iucnredlist.org/species/6241/50185829' },
    ],
  },
  'Litocranius walleri': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة بفكها السفلي من منظر جانبي في نقش مطبوع (بروك 1878 عبر كتاب الظباء 1898)، بلا هيكل كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('pending', 'لم أضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم أجد وصفًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: gerenukSkull1898,
        cap: 'جمجمة بفكها السفلي وقرنها من منظر جانبي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الثالث (طُبع في مايو 1898)، ص 231، والشكل المطبوع فوقه رقمه «Fig. 85». والعنوان المطبوع تحت النقش: «Skull of the Gerenuk. (From Brooke, P. Z. S. 1878, pl. lvi.)»، أي أن الرسم مأخوذ من لوحة بروك في وقائع جمعية علم الحيوان بلندن، المجلد 1878، اللوحة 56. والتسمية المطبوعة في الكتاب إنجليزية فقط بلا اسم علمي، فالنوع يتحدد من فصل الجيرينوك نفسه الذي يقع فيه الشكل؛ وبروك نشر اسمه سنة 1878 في المجلد، وقاعدة بيانات الثدييات تؤرّخ نشر الوصف بأبريل 1879 (Gazella walleri Brooke, 1879، وقائع جمعية علم الحيوان 1878(4): 929-930)، والاسم المعتمد اليوم Litocranius walleri. ويظهر في النقش: الجمجمة كاملة بفكها السفلي وأسنان الفكين، وقرن واحد ظاهر في هذا المنظر الجانبي، طويل منحنٍ إلى الخلف بحلقات مستعرضة كثيفة في نصفه الأسفل، ومحجر عيني كبير بارز. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار، ولا يذكر النقش جنس العينة.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 3, p. 231, fig. 85 (after Brooke, P. Z. S. 1878, pl. lvi)', lic: 'ملك عام',
        src: 'https://archive.org/details/bookofantelopes318942scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'كتاب الظباء، المجلد الثالث، ص 231: الجيرينوك (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes318942scla' },
      { label: 'قاعدة بيانات الثدييات: Litocranius walleri', href: 'https://www.mammaldiversity.org/taxon/1006155/' },
      { label: 'IUCN Red List: Litocranius walleri (NT، تقييم 20 أبريل 2016)', href: 'https://www.iucnredlist.org/species/12142/50190292' },
    ],
  },
  'Mustela subpalmata': {
    status: {
      skeleton: S('partial', 'جمجمة كاملة من ثلاثة أوجه من مرجع علمي (جانبي وظهري وبطني) مع الفك السفلي مرسومًا منفصلًا، وعليها مقياس مرسوم مقداره 1 سم، ولا تسميات مطبوعة على العظام، بلا هيكل كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'صور حية من القاهرة متاحة، بلا لوحة تشريح خارجي'),
      tracks: S('pending', 'لا دراسة آثار منشورة عثرت عليها'),
    },
    figures: [
      {
        img: egWeaselSkull,
        cap: 'جمجمة ابن عرس مصري في ثلاثة أوجه: جانبي، وظهري، وبطني، مع الفك السفلي مرسومًا منفصلًا، وعليها مقياس مرسوم مقداره 1 سم، ولا تسميات مطبوعة على العظام. من كتاب «الثدييات البرية المعاصرة في مصر (وسيناء)» (1980)، وقائمة لوحات المرجع تسميها «Skull of Mustela nivalis subpalmata»، بينما تحمل بطاقتنا الاسم المستقل Mustela subpalmata. وهي رسم علمي بالحبر لا صورة فوتوغرافية.',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._124.png',
      },
    ],
    signs: [
      'لا أثر بري موثق أنسبه إليه: ظهوره في القاهرة بين الناس موثق بالصور لا بدراسة آثار.',
      'حجمه الصغير جدًا (عشرات الغرامات) يميزه عن أي لاحم مصري آخر في المدن، بحسب القياسات المنشورة في مقالة ويكيبيديا.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980: skull of Egyptian weasel', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._124.png' },
      { label: 'IUCN Red List: Mustela subpalmata (LC, assessed 2015)', href: 'https://www.iucnredlist.org/species/41660/65993325' },
    ],
  },
  'Vulpes rueppellii': {
    status: {
      skeleton: S('partial', 'جمجمة فقط من مرجع علمي، بلا هيكل كامل موسوم'),
      internal: S('pending', 'لم أجد لوحة أحشاء مطابقة للنوع'),
      external: S('partial', 'وصف الشكل والفرو من مقالة ويكيبيديا وصور ميدانية'),
      tracks: S('pending', 'لم أجد وصفًا موثوقًا لأثر قدمه'),
    },
    figures: [
      {
        img: ruppFoxSkull,
        cap: 'جمجمة ثعلب روبل (Vulpes rueppellii) من الجانب، من كتاب «الثدييات البرية المعاصرة في مصر (وسيناء)» (1980)',
        credit: 'Dale J. Osborn وIbrahim Helmy', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._117.png',
      },
    ],
    signs: [
      'باطن قدميه مغطى بالفرو بالكامل حتى الوسائد، وهو تكيف مع حرارة الرمل، بحسب مقالة ويكيبيديا المرتبطة.',
      'لتفريقه عن الثعلب الأحمر تنشر مقالة ويكيبيديا مقارنة بين الجمجتين، وفي المرجع المصري شكل 112 يجمع جمجمة الثعلب الأحمر وثعلب روبل.',
      'لم أوثّق وصفًا لأثر قدمه في الرمل، فلا أنسب إليه أثرًا لم أقرأه.',
    ],
    refs: [
      { label: 'Osborn & Helmy 1980: skull of Rüppell\'s fox', href: 'https://commons.wikimedia.org/wiki/File:The_contemporary_land_mammals_of_Egypt_(including_Sinai)_(1980)_Fig._117.png' },
      { label: 'IUCN Red List: Vulpes rueppellii (LC, assessed 2015)', href: 'https://www.iucnredlist.org/species/23053/46197483' },
    ],
  },
  'Panthera leo': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('ok', 'لوحات عضلات ورأس علمية (ملك عام)'),
      external: S('ok', 'لوحة العضلات السطحية والملامح'),
      tracks: S('ok', 'رسم أثر القدم + وصف ميداني'),
    },
    figures: [
      {
        img: lionSkeleton,
        cap: 'هيكل أسد كامل (عينة متحف التشريح البيطري FMVZ USP). النقاط المرقمة على أهم العظام، وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Lion_%E2%80%9CPanthera_leo%E2%80%9D.jpg',
        labels: [
          L(15, 16, 'الجمجمة', 'Cranium'), L(20, 26, 'الفك السفلي', 'Mandibula'),
          L(30, 21, 'الفقرات الرقبية', 'Vv. cervicales'), L(38, 31, 'لوح الكتف', 'Scapula'),
          L(46, 38, 'الأضلاع', 'Costae'), L(45, 25, 'الفقرات الصدرية', 'Vv. thoracicae'),
          L(60, 29, 'الفقرات القطنية', 'Vv. lumbales'), L(73, 32, 'الحوض', 'Pelvis'),
          L(70, 52, 'عظم الفخذ', 'Femur'), L(70, 86, 'أصابع القدم الخلفية', 'Phalanges post.'),
          L(37, 47, 'العضد', 'Humerus'), L(36, 80, 'أصابع اليد الأمامية', 'Phalanges ant.'),
          L(84, 55, 'فقرات الذيل', 'Vv. caudales'),
        ],
      },
      {
        img: lionPlateSkeleton,
        cap: 'لوحة علمية: هيكل الأسد من الجانب (من كتاب Ellenberger–Baum–Dittrich «تشريح الحيوان للفنانين»، لوحة «Der Löwe Tafel 3») بحروفها التشريحية الأصلية',
        credit: 'Wilhelm Ellenberger & Hermann Baum (رسوم Hermann Dittrich)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Lion_anatomy_lateral_skeleton_view.jpg',
      },
      {
        img: lionPlateMuscles,
        cap: 'التشريح الخارجي والعضلي للأسد من الأمام: العضلات السطحية وعلاقتها بالهيكل («Der Löwe Tafel 4» من المرجع نفسه)',
        credit: 'Wilhelm Ellenberger & Hermann Baum (رسوم Hermann Dittrich)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Lion_anatomy_anterior_view.jpg',
      },
      {
        img: lionPlateHead,
        cap: 'تشريح رأس الأسد: العضلات والجمجمة والملامح الخارجية («Der Löwe Tafel 6» من المرجع نفسه)',
        credit: 'Wilhelm Ellenberger & Hermann Baum (رسوم Hermann Dittrich)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Lion_anatomy_head.jpg',
      },
      {
        img: lionSpoor,
        cap: 'لوحة قديمة تجمع الأسد مع رسم أثر قدميه (من سلسلة «الحيوانات وآثارها»، مجموعة رايكسميوزيوم)',
        credit: 'Rijksmuseum', lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Leeuw_met_spoor_Dieren_met_hun_sporen_(serietitel)_Spuhren_und_Fahrten_der_Tiere_(serietitel),_RP-P-1949-361.jpg',
      },
    ],
    signs: [
      'أثر القدم: أربع أصابع ووسادتان، والمخالب منكمشة فلا تظهر في الأثر عادة (صفة عامة في السنوريات).',
      'الفروق الميدانية عن النمر: أثر الأسد أكبر، ومشيته أثقل؛ لا يخزّن فرائسه على الأشجار.',
      'علامات أخرى: بقايا فرائس، وخدش الأرض بعد التغطية على الروث، وروث يحوي شعر وعظام الفريسة.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Lion' },
      { label: 'صور الهيكل واللوحات (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Lion_%E2%80%9CPanthera_leo%E2%80%9D.jpg' },
    ],
  },
  'Panthera pardus': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('partial', 'لوحتا معدة وحويصلة صفراوية/جهاز بولي وتناسلي أنثوي بمفتاح بوفون (1761)؛ بقية الأعضاء الداخلية قيد الإضافة'),
      external: S('partial', 'صورة نمر أفريقي كامل موسومة (العين، الأذن، الشوارب، الورديات، الكف، الذيل) + رسم ملامح موسوم (نمر قوقازي P. p. tulliana، موضح على الصورة)؛ تفصيلات الأقدام الخلفية قيد الإضافة'),
      tracks: S('ok', 'صورة أثر (رواها) + علامات مخالب'),
    },
    figures: [
      {
        img: leopardSkeleton,
        cap: 'هيكل نمر (Panthera pardus) معروض في متحف، ولافتة العينة «Panthère / Leopard / Panthera pardus» ظاهرة أسفل الصورة نفسها. النقاط المرقمة على أهم العظام وأسماؤها في القائمة أسفلها',
        credit: 'Leptictidium', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Panthera_pardus_skeleton.JPG',
        labels: [
          L(78, 38, 'الجمجمة', 'Cranium'), L(42, 9, 'العمود الفقري', 'Columna vertebralis'),
          L(45, 26, 'الأضلاع', 'Costae'), L(58, 60, 'الطرف الأمامي', 'Extremitas anterior'),
          L(38, 45, 'الطرف الخلفي', 'Extremitas posterior'), L(54, 80, 'رسغ اليد', 'Carpus'),
          L(37, 57, 'قدم خلفية', 'Pes posterior'),
        ],
      },
      {
        img: leopardStomach,
        cap: 'معدة النمر من الداخل مفتوحة — اللوحة XV من المجلد التاسع لـ«التاريخ الطبيعي» لبوفون (1761). وصف دوبانتون التشريحي في المجلد نفسه (ص 180) يفسّر حروف اللوحة: المريء (C) وفوهته العليا (B)، والثنايا الطولية (A)، وفوهات الغدد تحت الانحناء الصغير (F) وعلى الجانبين (G,H)، وموضع زاوية الجزء الأيمن (D). الحيوان المشرَّح ورد في النص باسم «Panthère» وهو النمر Panthera pardus. الشكلان 2 و3 أسفل اللوحة تكبيران لجدار المعدة ولم يرد لهما مفتاح صريح في النص فلم نوسمهما. النقاط المرقمة وأسماؤها في القائمة أسفل الصورة',
        credit: 'De Sève del. / Buffon, Histoire naturelle t. IX (1761), Iconographia Zoologica UvA', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Felis_pardus_-_anatomie_-_1700-1880_-_Print_-_Iconographia_Zoologica_-_Special_Collections_University_of_Amsterdam_-_UBA01_IZ22100137.tif',
        labels: [
          L(52.8, 13.5, 'المريء (C)', 'Oesophagus'), L(54.2, 19.2, 'الفوهة العليا «الفؤاد» (B)', 'Ostium cardiacum'),
          L(34.8, 25.8, 'الثنايا الطولية (A)', 'Plicae longitudinales'),
          L(48.5, 30.3, 'فوهات الغدد تحت الانحناء الصغير (F)', 'Ostia glandularum'),
          L(49, 35.7, 'موضع زاوية الجزء الأيمن (D)', 'Angulus partis dextrae'),
          L(34.5, 33, 'فوهات الغدد الجانبية (G)', 'Ostia glandularum'),
          L(70.8, 33.3, 'فوهات الغدد الجانبية (H)', 'Ostia glandularum'),
        ],
      },
      {
        img: leopardUrogenital,
        cap: 'الحويصلة الصفراوية (شكل 1) والجهازان البولي والتناسلي الأنثوي (شكل 2) للنمر — اللوحة XVI من المجلد التاسع لـ«التاريخ الطبيعي» لبوفون (1761). مفتاح الحروف من وصف دوبانتون في المجلد نفسه (ص 192-193): المثانة (C)، الإحليل (E)، المهبل (AB)، عنق الرحم (K) وجسمه (L) وقرناه (M,N)، والمبايض (X,R — سماها النص «testicules» بمصطلح عصره)؛ وشكل 1 حويصلة صفراوية بعنق مطوي (AB). الحيوان المشرَّح أنثى وردت في النص باسم «Panthère» وهي النمر Panthera pardus. الحروف التي لا تظهر على اللوحة أو لا مفتاح نصي لها لم تُوسم. النقاط المرقمة وأسماؤها في القائمة أسفل الصورة',
        credit: 'Buffon, Histoire naturelle t. IX (1761), Iconographia Zoologica UvA', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Felis_pardus_-_anatomie_-_1700-1880_-_Print_-_Iconographia_Zoologica_-_Special_Collections_University_of_Amsterdam_-_UBA01_IZ22100139.tif',
        labels: [
          L(77.3, 41.2, 'المثانة (C)', 'Vesica urinaria'), L(65.8, 59.3, 'الإحليل (E)', 'Urethra'),
          L(51.5, 41.1, 'جسم الرحم (L)', 'Corpus uteri'), L(51.5, 45, 'عنق الرحم (K)', 'Cervix uteri'),
          L(51.1, 54.7, 'المهبل (AB)', 'Vagina'), L(46.8, 29.5, 'قرن الرحم (M)', 'Cornu uteri'),
          L(32.6, 20.7, 'المبيض (X؛ «testicule» في النص)', 'Ovarium'),
          L(76, 64, 'الحويصلة الصفراوية (شكل 1)', 'Vesica biliaris'),
          L(76.7, 72, 'عنق الحويصلة المطوي (AB)', 'Ductus cysticus'),
        ],
      },
      {
        img: leopardTracks,
        cap: 'آثار أقدام نمر في الرمل، منتزه رواها الوطني، تنزانيا',
        credit: 'Richard Mortel', lic: 'CC BY 2.0',
        src: 'https://commons.wikimedia.org/wiki/File:Leopard_tracks,_Ruaha_National_Park_(1)_(29022939005).jpg',
      },
      {
        img: leopardStructure,
        cap: 'رسم توضيحي لملامح النمر: مخطط لنمر قوقازي (Panthera pardus tulliana — سلالة آسيوية من النوع نفسه) مع تفصيلات لطرف الذيل وباطن القدم والذراع؛ القياسات الرقمية على الرسم خاصة بهذه السلالة ولا تُقدَّم بوصفها أبعاد النمر الأفريقي. النقاط المرقمة على الملامح وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: "O'micron", lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Caucasian-leopard-structure-full.png',
        labels: [
          L(46, 42, 'ورديات الفراء', 'Maculae rosaceae'), L(33, 24, 'العين', 'Oculus'),
          L(80, 22, 'تفصيلة طرف الذيل', 'Cauda'), L(10, 72, 'باطن القدم: أربع أصابع ووسادة', 'Planta pedis'),
        ],
      },
      {
        img: leopardExterior,
        cap: 'نمر أفريقي (Panthera pardus pardus — التحديد النوعي من عنوان المصدر) يمشي في منتزه كروغر الوطنية بجنوب أفريقيا، أنثى بالغة (تسمى «Tatiana» بحسب المصدر). النقاط المرقمة على المعالم الظاهرة وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة. الذيل خارج بؤرة التركيز قليلًا لكنه ظاهر بحلقاته المميزة فوُسم؛ الأقدام الخلفية مخفية بالعشب فلم تُوسم',
        credit: 'Charles J. Sharp (2024)', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Leopard_(Panthera_pardus_pardus)_Kruger.jpg',
        labels: [
          L(52.8, 49, 'العين', 'Oculus'), L(52.8, 37.2, 'الأذن', 'Auris'),
          L(49.2, 57.2, 'الشوارب (الشعيرات الحسية)', 'Vibrissae'),
          L(65.4, 34.6, 'ورديات الفراء', 'Maculae rosaceae'),
          L(35.8, 89.8, 'الكف الأمامي', 'Manus'), L(80, 54.8, 'الذيل', 'Cauda'),
        ],
      },
      {
        img: leopardClawmarks,
        cap: 'علامات مخالب نمر على جذع شجرة (Panthera pardus)',
        credit: 'Regina Hart', lic: 'CC BY 2.0',
        src: 'https://commons.wikimedia.org/wiki/File:Leopard_claw_marks_(Panthera_pardus)(25804812807).jpg',
      },
    ],
    signs: [
      'الأثر: أربع أصابع بلا مخالب ظاهرة، أصغر من أثر الأسد وأدق.',
      'علامات مميزة: خدوش المخالب على جذوع الأشجار (مصورة أعلاه)، وتخزين الفريسة على الأغصان.',
      'الروث والبقايا تحت الأشجار التي يعلّق عليها فرائسه علامة دالة على وجوده.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Leopard' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Panthera_pardus_skeleton.JPG' },
      { label: 'رسم ملامح النمر القوقازي (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Caucasian-leopard-structure-full.png' },
      { label: 'لوحة معدة النمر، بوفون 1761 (ويكيميديا كومنز/جامعة أمستردام)', href: 'https://commons.wikimedia.org/wiki/File:Felis_pardus_-_anatomie_-_1700-1880_-_Print_-_Iconographia_Zoologica_-_Special_Collections_University_of_Amsterdam_-_UBA01_IZ22100137.tif' },
      { label: 'نص بوفون «التاريخ الطبيعي» المجلد التاسع - مفتاح اللوحة ص 180 (أرشيف الإنترنت)', href: 'https://archive.org/details/BIUSante_pharma_006262x09' },
      { label: 'لوحة الحويصلة الصفراوية والجهاز الأنثوي، بوفون 1761 (ويكيميديا كومنز/جامعة أمستردام)', href: 'https://commons.wikimedia.org/wiki/File:Felis_pardus_-_anatomie_-_1700-1880_-_Print_-_Iconographia_Zoologica_-_Special_Collections_University_of_Amsterdam_-_UBA01_IZ22100139.tif' },
      { label: 'صور دماغ نمر Panthera pardus (عينة جامعة ويسكونسن، مرجع خارجي فقط؛ سلالة العينة غير مذكورة)', href: 'https://brainmuseum.org/specimens/carnivora/leopard/index.html' },
    ],
  },
  'Loxodonta africana': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('ok', 'قلب حقيقي محفوظ + لوحة مقارنة الجماجم'),
      external: S('ok', 'صورتا خارجية موسومتان: أذن وعين وناب وخرطوم وذيل (ماساي مارا) + أقدام موسومة بالأظافر والجلد المتشقق (دامارالاند)'),
      tracks: S('ok', 'صورة أثر قدم (تسافو)'),
    },
    figures: [
      {
        img: elephantExternal,
        cap: 'فيل سافانا أفريقي (محمية ماساي مارا، كينيا) في وضعية جانبية. النقاط المرقمة على ملامح خارجية ظاهرة في الصورة نفسها وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة؛ الأقدام مستترة بالعشب الطويل فلم تُوسم',
        credit: 'Diego Delso (delso.photo)', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Elefante_africano_de_sabana_(Loxodonta_africana),_reserva_natural_Mas%C3%A1i_Mara,_Kenia,_2024-05-20,_DD_44.jpg',
        labels: [
          L(44, 42, 'الأذن الكبيرة المثلثة الشكل', 'Auricula'), L(35.2, 47.5, 'العين', 'Oculus'),
          L(30.5, 63.3, 'الناب (عاج)', 'Dens eburneus'),
          L(32.5, 55, 'الخرطوم', 'Proboscis'),
          L(88, 52, 'الذيل', 'Cauda'),
        ],
      },
      {
        img: elephantFeet,
        cap: 'قدما فيل سافانا أفريقي صحراوي (دامارالاند، ناميبيا) من الأمام، تظهر أظافرهما المستديرة البالية من المشي وجلد القدم متعدّد التشققات. الأفيال تمشي على أطراف أصابعها (وضعية دون-حافرية subunguligrade) بينما تعمل القدم وظيفيًا كقدم مسطحة بفضل وسادة دهنية كبيرة مرنة خلف الأصابع تغرس فيها أصابع زائفة (predigits) تنقل الحمل إلى الطرف (Panagiotopoulou وآخرون 2016، R. Soc. Open Science، عن النوع نفسه). لم تُرقَّم الأظافر بأرقام أصابع لأن تعيين كل ظفر لإصبعه غير مؤكد من هذا المنظور وحده. النقاط المرقمة وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة. المعالجة: تصغير من الأصل 4380×2920 إلى 2048 بكسل عرضًا',
        credit: 'Charles J. Sharp (Sharp Photography)', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Desert_elephant_(Loxodonta_africana)_feet.jpg',
        labels: [
          L(21, 77.9, 'أظافر القدم (في يسار الصورة)', 'Ungues'),
          L(59.3, 79.6, 'أظافر القدم (في يمين الصورة)', 'Ungues'),
          L(72, 72, 'جلد القدم المتشقق', 'Cutis rimata'),
        ],
      },
      {
        img: elephantSkeleton,
        cap: 'هيكل فيل السافانا «مارينا» (متنزه تورينغن للحيوان، إرفورت). النقاط المرقمة على أهم العظام وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'H. Zell', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Erfurt_-_Th%C3%BCringer_Zoopark_-_Loxodonta_africana_-_Skeleton.jpg',
        labels: [
          L(26, 22, 'الجمجمة', 'Cranium'), L(12, 54, 'الناب (عاج)', 'Dens incisivus'),
          L(36, 22, 'الفقرات الرقبية', 'Vv. cervicales'), L(43, 28, 'لوح الكتف', 'Scapula'),
          L(52, 40, 'الأضلاع', 'Costae'), L(55, 18, 'الفقرات الصدرية', 'Vv. thoracicae'),
          L(68, 19, 'الفقرات القطنية', 'Vv. lumbales'), L(80, 30, 'الحوض', 'Pelvis'),
          L(81, 50, 'عظم الفخذ', 'Femur'), L(80, 86, 'قدم خلفية', 'Pes posterior'),
          L(40, 50, 'العضد', 'Humerus'), L(43, 83, 'قدم أمامية', 'Pes anterior'),
          L(86, 50, 'فقرات الذيل', 'Vv. caudales'),
        ],
      },
      {
        img: elephantHeart,
        cap: 'قلب فيل أفريقي حقيقي محفوظ (متحف التاريخ الطبيعي جوته، GMZ) — من التشريح الداخلي للنوع نفسه',
        credit: 'Emőke Dénes', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Em_-_Loxodonta_africana_heart_-_GMZ_1.jpg',
      },
      {
        img: elephantSkulls,
        cap: 'لوحة قديمة تقارن جمجمتي فيل السافانا (Loxodonta africana) وفيل الغابة (L. cyclotis) من الأعلى',
        credit: 'منشورات جمعية لندن الحيوانية (PZSL)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Loxodonta_africana-cyclotis_skulls_PZSL.png',
      },
      {
        img: elephantSpoor,
        cap: 'أثر قدم فيل أفريقي في التربة، محيط منتزه تسافو الغربي، كينيا',
        credit: 'CT Cooper', lic: 'CC BY 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Loxodonta_africana_footprint_found_within_the_Voyager_Ziwani_Safari_Camp,_on_the_edge_of_the_Tsavo_West_National_Park,_near_Ziwani,_Kenya.jpg',
      },
    ],
    signs: [
      'الأثر: دائري عريض بلا أصابع ظاهرة، وتظهر فيه تشققات جلد القدم؛ يكبر قطره بكبر الفيل.',
      'علامات مميزة: أغصان مكسورة ولحاء مقشور وروث ليفي خشن كثير.',
      'مسارات الفيلة بين المراعي والماء تكون عريضة ومهشمة النباتات.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/African_bush_elephant' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Erfurt_-_Th%C3%BCringer_Zoopark_-_Loxodonta_africana_-_Skeleton.jpg' },
    ],
  },
  'Ceratotherium simum': {
    status: {
      skeleton: S('ok', 'هيكل كامل معروض بمتحف التشريح المقارن (باريس) وبطاقة المتحف تسمي النوع + لوحة جماجم Heller'),
      internal: S('partial', 'الدماغ فقط (صور سطح دماغ محفوظ بالمثبّت، عينة أنثى واحدة عمرها 3 سنوات، Bhagwandin وآخرون 2017)؛ بقية الأعضاء الداخلية لم نعثر لها في بحثنا حتى الآن على صورة حرة الترخيص موسومة للنوع'),
      external: S('partial', 'لوحة Lydekker (1913) المقارنة: بنية الرأس والشفة المربعة'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص للنوع؛ أُضيف وصف شكل الأثر ومقاسه من مرجع ميداني في قائمة العلامات'),
    },
    figures: [
      {
        img: whiterhinoSkeletonMnhn,
        cap: 'هيكل وحيد قرن أبيض كامل معروض في قاعة التشريح المقارن بالمتحف الوطني للتاريخ الطبيعي (باريس). بطاقة المتحف الظاهرة أسفل الصورة تسمي النوع Ceratotherium simum وتذكر أنها أنثى جمعها Delegorgue بجنوب أفريقيا (1838-1844) واقتناها المتحف عام 1846. النقاط المرقمة على أهم العظام الظاهرة وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Hypsibius / Wikimedia Commons', lic: 'CC BY 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Rhinoceros_simus_1846_MNHN.jpg',
        labels: [
          L(72, 26, 'الجمجمة', 'Cranium'), L(64, 44, 'الفك السفلي', 'Mandibula'),
          L(43, 14, 'الفقرات الصدرية (أشواكها العصبية العالية)', 'Vv. thoracicae'),
          L(23, 33, 'الأضلاع', 'Costae'), L(36, 26, 'لوح الكتف', 'Scapula'),
          L(33, 55, 'عظام الطرف الأمامي', 'Ossa membri anterioris'),
        ],
      },
      {
        img: rhinoHeadsLydekker,
        cap: 'لوحة مقارنة من فهرس الثدييات حافظات الظلف بالمتحف البريطاني (Lydekker 1913): رأس وحيد القرن الأبيض (يسار) بخطمها العريض المستطيل المرتبط بالرعي، ورأس وحيد القرن الأسود (يمين) بشفتها العليا المعقوفة القابضة المرتبطة بقطف الأغصان. النقاط المرقمة موضحة في القائمة أسفل الصورة',
        credit: 'R. Lydekker, Cat. Ungulate Mammals BM (1913)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Heads_of_White_Rhinoceros_and_Black_Rhinoceros.jpg',
        labels: [
          L(11, 86, 'الخطم العريض المستطيل (الشفة المربعة)', 'Rostrum latum quadratum'),
          L(8, 40, 'القرن الأمامي', 'Cornu anterius'), L(18.5, 36, 'القرن الخلفي', 'Cornu posterius'),
          L(43, 18, 'الأذن القمعية', 'Auricula'),
          L(63, 83, 'الشفة العليا القابضة (وحيد القرن الأسود، تفسير مقارن)', 'Labium sup. praehensile'),
        ],
      },
      {
        img: whiterhinoSkulls,
        cap: 'لوحة من مرجع وحيد القرن الأبيض (Heller 1913، لوحة 21): جماجم Ceratotherium simum من الأسفل تظهر صفوف الأضراس والحنك العظمي. النقاط المرقمة موضحة في القائمة أسفل الصورة',
        credit: 'Edmund Heller, The White Rhinoceros (1913), Pl. 21', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Heller,_The_White_Rhinoceros_(1913),_Pl._21.jpg',
        labels: [
          L(61, 11, 'الأضراس العليا', 'Dentes molares sup.'),
          L(60, 16, 'الحنك العظمي', 'Palatum osseum'),
          L(26, 14, 'القحف (مؤخر الجمجمة)', 'Occiput'),
        ],
      },
      {
        img: whiterhinoBrain,
        cap: 'دماغ وحيد قرن أبيض (Ceratotherium simum): أنثى عمرها 3 سنوات، دماغ مُثبَّت بالبارافورمالدهيد بعد التروية وأُخرج من الجمجمة، وهذه صور فوتوغرافية لسطحه (لا صور رنين مغناطيسي، فالرنين استُعمل في أشكال أخرى من الدراسة نفسها). ثلاثة مناظر: علوي وجانبي وسفلي؛ العمود الأيسر بلا حروف والأيمن بحروف المؤلفين الأصلية المطبوعة على الصورة، وشريط المقياس 1 سم. علامة (؟) عند المؤلفين تعني احتمالاً غير مؤكد. هذه الصورة تغطي الدماغ فقط وليست تشريحًا داخليًا كاملاً للنوع. الشارات المرقمة في الهامش الأسود موصولة بخطوط رفيعة بنقاط صغيرة على البنية، وحروف المؤلفين المطبوعة على الصورة لم تُحجب. أسماء الشارات في القائمة أسفل الصورة',
        credit: 'Bhagwandin A, Haagensen M, Manger PR (2017), Frontiers in Neuroanatomy 11:74, Fig. 2', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5583206/',
        labels: [
          L(59.3, 4.9, 'القشرة المخية الحديثة (NEO)', 'Neocortex (NEO)', 59.3, 19.7),
          L(80.7, 4.9, 'نصفا المخيخ (h)', 'Pars hemispherica cerebelli (h)', 73.8, 19.1),
          L(94.6, 16.9, 'الدودة المخيخية (v)', 'Vermis cerebelli (v)', 73.5, 22.8),
          L(94.6, 27.4, 'الحبل الشوكي (sc)', 'Medulla spinalis (sc)', 81.7, 22.8),
          L(44.7, 94.4, 'البصلة الشمية (OB)', 'Bulbus olfactorius (OB)', 44.7, 71.4),
          L(58.2, 94.4, 'الجسمان الحلميان (mb)', 'Corpora mammillaria (mb)', 61.1, 74.0),
          L(70.8, 94.4, 'الجسر (p)', 'Pons (p)', 70.8, 71.7),
          L(82.7, 94.4, 'النخاع المستطيل (mo)', 'Medulla oblongata (mo)', 74.7, 72.0),
        ],
      },
    ],
    signs: [
      'الأثر: ثلاثي الأصابع مميز (ثلاثة أصابع واضحة للأمام)، أعرض من أثر وحيد القرن الأسود عادة.',
      'شكل الأثر (Natasha Anderson، Lowveld Rhino Trust، زيمبابوي): مؤخرة وسادة القدم في الأبيض تميل إلى تقعّر في الوسط يترك انطباع حرف W مستدير فيبدو الأثر مستطيلاً قليلاً نحو الكعب، أما أثر الأسود فمستدير في مجمله وقد يظهر فيه تقعّر طفيف أحيانًا. الفرق ليس قاطعًا، والصغار يتشابهان أكثر.',
      'مقاس الأثر (المصدر نفسه): عرض أثر الأبيض البالغ من حافة المخالب قد يصل إلى نحو 30 سم في القدم الأمامية و25 سم في الخلفية، بينما أثر الأسود البالغ نحو 23 سم أمامية و20 سم خلفية عادة. المقاس معيار صعب لأنك نادرًا ما تجد الأثرين متجاورين، وللقدم الأمامية والخلفية مقاسان مختلفان فلا تحسبهما لحيوانين.',
      'علامات مميزة: مراحيض جماعية (middens) يعيد استخدامها، وعلامات حكّ على الصخور والجذوع.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/White_rhinoceros' },
      { label: 'الفرق بين أثر الأبيض والأسود (Save the Rhino / Lowveld Rhino Trust، 2014)', href: 'https://www.savetherhino.org/rhino-species/white-rhino/what-is-the-difference-between-black-and-white-rhino-footprints/' },
      { label: 'لوحة الجماجم (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Heller,_The_White_Rhinoceros_(1913),_Pl._21.jpg' },
      { label: 'صورة الهيكل الكامل MNHN (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Rhinoceros_simus_1846_MNHN.jpg' },
    ],
  },
  'Diceros bicornis': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه + جمجمة بقرنيها'),
      internal: S('partial', 'رسم أعضاء بتعليقات غوردون اليدوية (تشريح 1778): كبد ومعدة ولسان وطحال + الدماغ (صور سطح دماغ محفوظ، ذكر واحد، Bhagwandin وآخرون 2017)؛ بقية الأعضاء قيد الإضافة'),
      external: S('partial', 'جمجمة بقرنيها الكيراتينيين + لوحة قرون موصوفة في نص صفحتها (PZSL 1889) + لوحة Lydekker المقارنة للشفة القابضة + دراسة عين بالحجم الطبيعي (غوردون 1778)'),
      tracks: S('ok', 'رسم أثر بمقاسات بخط غوردون (تشريح 1778، رايكس) + لوحة Stigand'),
    },
    figures: [
      {
        img: blackrhinoOrgans,
        cap: 'أعضاء وحيد قرن أسود رسمها روبرت ياكوب غوردون من تشريح ثور نُكّته في 2 نوفمبر 1778 عند نهر غامكا (إقليم الكاب، جنوب أفريقيا)؛ يُسنده فهرس رايكس إلى D. b. bicornis، وهو استعمال فهرسي تاريخي للاسم الثلاثي قد يخالف التصنيفات الحالية. كل عضو مسمّى بتعليق غوردون اليدوي الهولندي على الورقة نفسها: الكبد برؤيتين (A وB «من الجهة السفلى») ودوّن أنه «ثلاثة فصوص كلها مشقوقة، 28 بوصة، ولا مرارة له»؛ والمعدة («الكرش الأول» وكان مليئًا بأغصان وأوراق ممضوغة كما دوّن)؛ واللسان مع تفصيل لباطن طرفه؛ والطحال («بني اللون»، دوّن طوله 3 أقدام و9 بوصات وعرضه 8 بوصات). نصفا الورقة المطوية الأصلية (أطلس غوردون، متحف رايكس RP-T-1914-17-208) رُتّبا عموديًا ووُجّها لتُقرأ الكتابة أفقيًا. النقاط المرقمة وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'R. J. Gordon (1778), Gordon Atlas, Rijksmuseum RP-T-1914-17-208', lic: 'ملك عام',
        src: 'https://www.rijksmuseum.nl/en/collection/object/Diceros-bicornis-bicornis-Rhinoceros-organs--cf6dc519add33c6053794e89fdb7bcb7',
        labels: [
          L(71.1, 23.4, 'الكبد (من الجهة السفلى)', 'Hepar'), L(71.1, 67.6, 'المعدة (الكرش الأول)', 'Gaster'),
          L(25, 68.5, 'اللسان', 'Lingua'), L(53.3, 89.2, 'الطحال', 'Splen'),
        ],
      },
      {
        img: blackrhinoSpoor,
        cap: 'الجزء الأيمن من ورقة أخرى لروبرت ياكوب غوردون من التشريح نفسه (الكاب، 1778؛ أطلس غوردون، رايكس RP-T-1914-17-211): العين مرسومة بالحجم الطبيعي وبتعليقه اليدوي «het auge» وملاحظته اللونية («أزرق فاتح بحافة سوداء وخارجها البني الأسود، والبياض بعروق حمراء»)، وأثر القدم بتعليقه «de spoor» وبقياسات مدوّنة بالقدم الراينلندي. قُصّ هذا الجزء من الورقة الأصلية وتظهر عند حافته اليسرى خصلات حبر من دراسة أخرى على الورقة نفسها (خارج القص). النقطتان واسمتاهما في القائمة أسفل الصورة',
        credit: 'R. J. Gordon (1778), Gordon Atlas, Rijksmuseum RP-T-1914-17-211', lic: 'ملك عام',
        src: 'https://www.rijksmuseum.nl/en/collection/object/Diceros-bicornis-bicornis-Rhinoceros--41bb9163cde1337a4732a07534d65fbc',
        labels: [
          L(56.7, 44.3, 'العين (بالحجم الطبيعي)', 'Oculus'), L(41.4, 85.4, 'أثر القدم', 'Vestigium'),
        ],
      },
      {
        img: blackrhinoSkeleton,
        cap: 'هيكل وحيد القرن الأسود كامل (المتحف الإقليمي للتاريخ الطبيعي، بوبانسوار). النقاط المرقمة على أهم العظام وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Ramjit Tudu', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:African_Black_Rhinoceros_Skeleton_at_Regional_Museum_of_Natural_History,_Bhubaneswar.jpg',
        labels: [
          L(15, 30, 'الجمجمة', 'Cranium'), L(17, 41, 'الفك السفلي', 'Mandibula'),
          L(30, 25, 'الفقرات الرقبية', 'Vv. cervicales'), L(40, 28, 'لوح الكتف', 'Scapula'),
          L(55, 15, 'الفقرات الصدرية', 'Vv. thoracicae'), L(58, 40, 'الأضلاع', 'Costae'),
          L(72, 18, 'الفقرات القطنية', 'Vv. lumbales'), L(82, 25, 'الحوض', 'Pelvis'),
          L(83, 45, 'عظم الفخذ', 'Femur'), L(82, 83, 'قدم خلفية', 'Pes posterior'),
          L(38, 50, 'العضد', 'Humerus'), L(38, 90, 'قدم أمامية', 'Pes anterior'),
          L(93, 20, 'فقرات الذيل', 'Vv. caudales'),
        ],
      },
      {
        img: blackrhinoSkull,
        cap: 'جمجمة وحيد قرن أسود بقرنيها الكيراتينيين (متحف التاريخ الطبيعي الوطني الفرنسي MNHN)',
        credit: 'Jebulon', lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Diceros_bicornis_MNHN.jpg',
      },
      {
        img: blackrhinoHornsPage,
        cap: 'جلد وجه ذكر وحيد قرن أسود شرقي (Rhinoceros bicornis، عينة من كليمنجارو وصفها W. H. Flower في PZSL 1889): يذكر نص الصفحة نفسه قرنًا أماميًا بطول 13.5 بوصة، وقرنًا ثانيًا 10 بوصات، وقرنًا ثالثًا شاذًا 5.5 بوصات خلف الثاني. التسميات من مفتاح نص الصفحة، والنقاط المرقمة وأسماؤها في القائمة أسفل الصورة',
        credit: 'W. H. Flower / PZSL (1889)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:PZSL1889Page448.png',
        labels: [
          L(28, 69, 'القرن الأمامي', 'Cornu anterius'), L(47, 65, 'القرن الثاني', 'Cornu posterius'),
          L(72, 66, 'القرن الثالث الشاذ', 'Cornu tertium abnorme'),
        ],
      },
      {
        img: rhinoHeadsLydekker,
        cap: 'لوحة مقارنة من فهرس الثدييات حافظات الظلف بالمتحف البريطاني (Lydekker 1913): رأس وحيد القرن الأسود (يمين) بشفتها العليا المعقوفة القابضة التي تقطف بها الأغصان، ورأس وحيد القرن الأبيض (يسار) بخطمها العريض المستطيل. النقاط المرقمة موضحة في القائمة أسفل الصورة',
        credit: 'R. Lydekker, Cat. Ungulate Mammals BM (1913)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Heads_of_White_Rhinoceros_and_Black_Rhinoceros.jpg',
        labels: [
          L(63, 83, 'الشفة العليا المعقوفة القابضة', 'Labium sup. praehensile'),
          L(56.5, 40, 'القرن الأمامي', 'Cornu anterius'), L(87.5, 37, 'الأذن', 'Auricula'),
          L(11, 86, 'الخطم العريض المستطيل (وحيد القرن الأبيض، تفسير مقارن)', 'Rostrum latum quadratum'),
        ],
      },
      {
        img: rhinoSpoorStigand,
        cap: 'لوحة أثر قدم «وحيد قرن، ذكر، في الرمل الصلب» من كتاب Stigand (1909)، عُدّل اتجاهها لقراءة عنوانها المطبوع ورُفع التباين قليلًا لإظهار الرسم الرصاصي الباهت دون تغيير محتواه. نسبة الأثر إلى وحيد القرن الأسود مستندة إلى سياق الكتاب: فصل وحيد القرن فيه (ص 74-77) مخصص للنوع Rhinoceros bicornis ويميّزه عن وحيد قرن برشل الأبيض، وليست تشخيصًا مستقلًا من الأثر وحده؛ ولا يمكن الجزم بتمييز أثر الأسود عن الأبيض من هذا الرسم منفردًا. يظهر ثلاث أصابع عريضة تشبه قطع الحافر في مقدمة الأثر، ويذكر النص أن القدم الأمامية أكبر من الخلفية وكلتاهما مستديرتان تقريبًا',
        credit: 'C. H. Stigand (1909)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Central_African_game_and_its_spoor_(IA_centralafricanga00stig).pdf',
      },
      {
        img: blackrhinoBrain,
        cap: 'دماغ وحيد قرن أسود (Diceros bicornis): ذكر عمره 40 سنة من حديقة بريتوريا الوطنية للحيوان، دماغ مُثبَّت بالبارافورمالدهيد بعد التروية وأُخرج من الجمجمة؛ صور فوتوغرافية لسطحه (لا رنين مغناطيسي). مناظر علوي وجانبي وسفلي؛ العمود الأيسر بلا حروف والأيمن بحروف المؤلفين، وشريط المقياس 1 سم. علامتا (؟) تعنيان احتمالاً غير مؤكد عند المؤلفين. هذه الصورة تغطي الدماغ فقط. الشارات المرقمة في الهامش الأسود موصولة بخطوط رفيعة بنقاط صغيرة على البنية، وحروف المؤلفين المطبوعة على الصورة لم تُحجب؛ علامة sf? الأصلية غير مرقمة هنا. أسماء الشارات في القائمة أسفل الصورة',
        credit: 'Bhagwandin A, Haagensen M, Manger PR (2017), Frontiers in Neuroanatomy 11:74, Fig. 1', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5583206/',
        labels: [
          L(46.6, 4.1, 'البصلة الشمية (OB)', 'Bulbus olfactorius (OB)', 46.6, 21.6),
          L(55.1, 4.1, 'ثلم مخروطي محتمل (cs?) — غير مؤكد عند المؤلفين', 'Sulcus cruciatus? (cs?)', 53.0, 23.0),
          L(66.4, 4.1, 'القشرة المخية الحديثة (NEO)', 'Neocortex (NEO)', 64.9, 20.1),
          L(78.2, 4.1, 'نصفا المخيخ (h)', 'Pars hemispherica cerebelli (h)', 76.4, 19.8),
          L(94.8, 11.2, 'الحبل الشوكي (sc)', 'Medulla spinalis (sc)', 83.2, 20.4),
          L(94.8, 21.8, 'الدودة المخيخية (v)', 'Vermis cerebelli (v)', 76.4, 26.0),
          L(46.6, 95.3, 'البصلة الشمية (OB) — المنظر السفلي', 'Bulbus olfactorius (OB), ventral', 46.6, 73.2),
          L(61.6, 95.3, 'الجسمان الحلميان (mb)', 'Corpora mammillaria (mb)', 63.5, 75.3),
          L(72.3, 95.3, 'الجسر (p)', 'Pons (p)', 72.6, 74.7),
          L(82.9, 95.3, 'النخاع المستطيل (mo)', 'Medulla oblongata (mo)', 78.2, 75.0),
        ],
      },
    ],
    signs: [
      'الأثر: ثلاثي الأصابع مميز مثل وحيد القرن الأبيض، مع حواف أدق.',
      'علامات مميزة: مراحيض (middens) يفرّشها بحركة الرجل الخلفية، وأغصان مقضومة بزاوية مائلة كأنها مقصوصة.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Black_rhinoceros' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:African_Black_Rhinoceros_Skeleton_at_Regional_Museum_of_Natural_History,_Bhubaneswar.jpg' },
      { label: 'صفحة PZSL 1889 لوصف القرون (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:PZSL1889Page448.png' },
      { label: 'لوحة Lydekker المقارنة للرأسين (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Heads_of_White_Rhinoceros_and_Black_Rhinoceros.jpg' },
    ],
  },
  'Syncerus caffer': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('pending', 'لم يُضف بعد'),
      external: S('partial', 'صورة كاملة موسومة (قاعدة القرن، العين، الأذن، الخطم، الذيل) + لوحة قرني ثور كونغو 1898؛ الأقدام مخفية بالعشب'),
      tracks: S('ok', 'رسم أثر بمقياس + لوحة Stigand'),
    },
    figures: [
      {
        img: buffaloExterior,
        cap: 'جاموس الكاب في حديقة بحيرة ناكورو الوطنية بكينيا (التحديد النوعي من عنوان المصدر، وإقليم ناكورو ضمن انتشار S. c. caffer). النقاط المرقمة على المعالم الظاهرة وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة. الأقدام مخفية بالعشب الكثيف فلم تُوسم. الطائر الصغير على الظهر نقّار ثيران (Buphagus) وليس جزءًا من التشريح',
        credit: 'Diego Delso (2024)', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:B%C3%BAfalo_cafre_(Syncerus_caffer),_parque_nacional_del_lago_Nakuru,_Kenia,_2024-05-18,_DD_85.jpg',
        labels: [
          L(23.1, 40.4, 'قاعدة القرن الملتحمة', 'Basis cornu (boss)'), L(25.8, 50.7, 'العين', 'Oculus'),
          L(33.8, 56.3, 'الأذن', 'Auris'), L(18.8, 55.3, 'الخطم', 'Planum nasolabiale'),
          L(89.5, 57.2, 'الذيل', 'Cauda'),
        ],
      },
      {
        img: buffaloSkeleton,
        cap: 'هيكل جاموس الكاب (عينة متحف التشريح البيطري FMVZ USP، موصوفة نصًا Syncerus caffer). النقاط المرقمة على أهم العظام وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Buffalo_skeleton_at_MAV-USP.jpg',
        labels: [
          L(82, 18, 'الجمجمة', 'Cranium'), L(68, 12, 'غلاف القرن العظمي', 'Cornu'),
          L(84, 27, 'الفك السفلي', 'Mandibula'), L(66, 24, 'الفقرات الرقبية', 'Vv. cervicales'),
          L(59, 30, 'لوح الكتف', 'Scapula'), L(42, 38, 'الأضلاع', 'Costae'),
          L(50, 20, 'الفقرات الصدرية', 'Vv. thoracicae'), L(35, 20, 'الفقرات القطنية', 'Vv. lumbales'),
          L(17, 27, 'الحوض', 'Pelvis'), L(17, 48, 'عظم الفخذ', 'Femur'),
          L(14, 68, 'عظام الساق الخلفية', 'Metatarsus'), L(60, 48, 'العضد', 'Humerus'),
          L(62, 68, 'عظام الساق الأمامية', 'Metacarpus'),
        ],
      },
      {
        img: buffaloSpoor,
        cap: 'رسم أثر قدم الجاموس (خف مشقوق) مع مقياس بالسنتيمتر',
        credit: 'Nomdeplume', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Buffelspoor.PNG',
      },
      {
        img: buffaloSpoorPlate,
        cap: 'لوحة أثر جاموس ذكر «في الرمل الجاف» من كتاب Stigand «طرائد وسط أفريقيا وآثارها» (1909)',
        credit: 'C. H. Stigand (1909)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Central_African_game_and_its_spoor_(IA_centralafricanga00stig).pdf',
      },
      {
        img: buffaloHorns,
        cap: 'جبهة وقرنا ثور مسن من جاموس الكونغو الأحمر (Syncerus caffer nanus) من العينة النمطية المحفوظة في المتحف البريطاني — من كتاب Lydekker «Wild Oxen, Sheep and Goats» (1898)، والتسمية من تعليق اللوحة المطبوع أسفلها. النقطتان واسمتاهما في القائمة أسفل الصورة',
        credit: 'R. Lydekker (1898)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Wild_oxen,_sheep_and_goats_of_all_lands,_living_and_extinct_(Page_106,_Fig._21)_BHL9370062.jpg',
        labels: [
          L(39, 57, 'القرن', 'Cornu'), L(50, 61.5, 'الجبهة بين قاعدتي القرنين', 'Frontlet'),
        ],
      },
    ],
    signs: [
      'الأثر: خف مشقوق كبير يشبه أثر البقر لكنه أعرض وأثقل، ويتسع انفتاحه في الأرض اللينة.',
      'علامات مميزة: برك طين يتمرغ فيها، وروث يشبه روث الأبقار، وشعر على الأشجار المنخفضة.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/African_buffalo' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Buffalo_skeleton_at_MAV-USP.jpg' },
      { label: 'لوحة قرون جاموس الكونغو، Lydekker 1898 (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Wild_oxen,_sheep_and_goats_of_all_lands,_living_and_extinct_(Page_106,_Fig._21)_BHL9370062.jpg' },
      { label: 'صورة الجاموس الخارجية، ناكورو 2024 (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:B%C3%BAfalo_cafre_(Syncerus_caffer),_parque_nacional_del_lago_Nakuru,_Kenia,_2024-05-18,_DD_85.jpg' },
    ],
  },
  'Hippopotamus amphibius': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('partial', 'معدة وأمعاء برسم غوردون (تشريح 1778، رايكس) بترقيمه التاريخي No.I–IV + معدة بوفون وكليتان؛ + القلب (صور تشريح قلب مثبَّت، حيوانات حديقة كوبنهاغن، Thomsen وآخرون 2025)؛ بقية الأعضاء قيد الإضافة'),
      external: S('partial', 'صورة جانبية موسومة + لوحة إفراز الجلد + فكّان وأسنان برسم غوردون بوسمه وتعليقه (1777-1795)؛ رسوم تشريح خارجية مفصلة أخرى قيد الإضافة'),
      tracks: S('ok', 'صورة أثر (روندفلاي) + لوحة Stigand'),
    },
    figures: [
      {
        img: hippoGordonStomach,
        cap: 'معدة فرس النهر بأقسامها وأمعاؤه من تشريح روبرت ياكوب غوردون لحيوان نصف ناضج بالكاب (أطلس غوردون، رايكس RP-T-1914-17-209-B). كل رسم معلّق بخط غوردون نفسه: الأحشاء «كما تظهر والبطن مشقوق والحيوان على ظهره» مع تدوين «20 بوصة طولًا»، والمعدة مرقّمة منه No.I إلى No.IIII مع ملاحظته المدوّنة أسفل الورقة: «المعدة الثانية والثالثة تقريبًا كما عند البقر، أما الأولى فأدقّ نسيجًا والرابعة ملساء تمامًا»، وكتب على الثالثة «عشر خانات في المعدة الكبرى». الترقيم No.I–IV ترقيم غوردون التاريخي على قياس البقر كما دوّن؛ أما التشريح الحديث لمعدة فرس النهر تحديدًا (Langer 1975 و1976) فيسمي أربع حجرات بأسماء أخرى: كيسًا أعور جداريًا وكيسًا أعور حشويًا وحجرة موصلة ومعدة غدية، ولا يمكن مطابقة أرقام غوردون عليها واحدًا واحدًا من الرسم وحده. النقاط المرقمة وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'R. J. Gordon (1777-1795), Gordon Atlas, Rijksmuseum RP-T-1914-17-209-B', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Hippopotamus_amphibius_(Nijlpaard),_maag_en_ingewanden,_RP-T-1914-17-209-B.jpg',
        labels: [
          L(86.2, 85.2, 'المعدة (No. I بترقيم غوردون)', 'Gaster No. I (Gordon 1778)'), L(65.9, 82.3, 'المعدة (No. II بترقيم غوردون)', 'Gaster No. II (Gordon 1778)'),
          L(72.7, 44, 'المعدة (No. III بترقيم غوردون)', 'Gaster No. III (Gordon 1778)'), L(69.1, 9.3, 'المعدة (No. IV بترقيم غوردون)', 'Gaster No. IV (Gordon 1778)'),
          L(7, 21, 'الأمعاء', 'Intestina'),
        ],
      },
      {
        img: hippoJawsGordon,
        cap: 'فكّا فرس النهر العلوي والسفلي بأسنانهما، برسم روبرت ياكوب غوردون (رأس الرجاء الصالح، 1777-1795، رايكسميوزيوم RP-T-1914-17-199) لمسمّى Hippopotamus amphibius. وسم غوردون اللوحة بخطه: «Bovenkaak» (الفك العلوي — لثور، وأنياب الأنثى وقواطعها أصغر بنحو الثلث) و«Beneden kaak» (الفك السفلي). من حاشيته المدوّنة: هذه العينة 36 سنًا وغالبية الأفراد 38، وتوجد أحيانًا سنان صغيرتان مدببتان زائدتان في الموضعين المعلَّمين «1.» و«2.» وقد تظهران في الفك السفلي أيضًا (العلامتان «1.» و«3.» ظاهرتان بخطه على الفك السفلي)، والنتوءان اللحميان «3:4» في الفك العلوي ينطبقان على تجويفين في الفك السفلي عند إغلاق الفم. من قياساته المدوّنة: ناب الفك السفلي 8¾ بوصة راينلاندية على امتداد انحنائه. تقاطع حديث: الصيغة السنية المعتمدة اليوم للنوع I 2/2، C 1/1، P 3-4/3-4، M 3/3 = 36-40 (Hippo Specialist Group؛ Acta Veterinaria 2018)، فعدّ غوردون المعتاد (38) داخل المدى الحديث، وتُفسَّر الأعداد الزائدة حديثًا باحتباس أسنان لبنية أو أسنان زائدة. النقاط المرقمة وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'R. J. Gordon (1777-1795), Gordon Atlas, Rijksmuseum RP-T-1914-17-199', lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Boven_en_onder-_kaak_van_Hippopotamus_amphibius_(Nijlpaard),_RP-T-1914-17-199.jpg',
        labels: [
          L(34.6, 43.1, 'أضراس الفك العلوي', 'Molares superiores'), L(46.8, 76, 'قواطع الفك العلوي', 'Incisivi superiores', 32.8, 70.8),
          L(23.3, 75, 'ناب الفك العلوي', 'Caninus superior', 29.1, 69.3),
          L(27.9, 54, 'النتوء اللحمي (3:4 في تعليق غوردون)', 'Torus carnosus (3:4)'),
          L(62.4, 70.6, 'ناب الفك السفلي', 'Caninus inferior'), L(70, 72, 'قواطع الفك السفلي', 'Incisivi inferiores'),
        ],
      },
      {
        img: hippoSkeleton,
        cap: 'هيكل فرس النهر (عينة متحف التشريح البيطري FMVZ USP). النقاط المرقمة على أهم العظام وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Hippopotamus_amphibius_at_MAV-USP.jpg',
        labels: [
          L(72, 20, 'الجمجمة', 'Cranium'), L(75, 35, 'الفك السفلي', 'Mandibula'),
          L(88, 29, 'الناب السفلي', 'Dens caninus inf.'), L(55, 25, 'الفقرات الرقبية', 'Vv. cervicales'),
          L(46, 35, 'لوح الكتف', 'Scapula'), L(30, 35, 'الأضلاع', 'Costae'),
          L(40, 22, 'الفقرات الصدرية', 'Vv. thoracicae'), L(24, 22, 'الفقرات القطنية', 'Vv. lumbales'),
          L(15, 32, 'الحوض', 'Pelvis'), L(16, 48, 'عظم الفخذ', 'Femur'),
          L(14, 71, 'قدم خلفية', 'Pes posterior'), L(49, 80, 'قدم أمامية', 'Pes anterior'),
        ],
      },
      {
        img: hippoSpoor,
        cap: 'أثر قدم فرس نهر في طين جاف (محمية روندفلاي الطبيعية) مع قدم إنسان للمقارنة',
        credit: 'مصور غير معروف (محمية روندفلاي)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Hippo_footprint_at_Rondevlei_Nature_Reserve.jpg',
      },
      {
        img: hippoSpoorPlate,
        cap: 'لوحة أثر فرس النهر من كتاب Stigand «طرائد وسط أفريقيا وآثارها» (1909)',
        credit: 'C. H. Stigand (1909)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Central_African_game_and_its_spoor_(IA_centralafricanga00stig).pdf',
      },
      {
        img: hippoExternal,
        cap: 'فرس نهر من الجانب (حديقة حيوان مدريد). النقاط المرقمة على أبرز ملامح الهيئة الخارجية وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Fernando Losada Rodríguez', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Hippopotamus_amphibius.001_-_Zoo_Aquarium_de_Madrid.JPG',
        labels: [
          L(13.5, 59, 'المنخر', 'Nares'), L(19.5, 49, 'العين', 'Oculus'),
          L(21, 43, 'الأذن', 'Auris'), L(52, 33, 'الجلد السميك', 'Cutis crassa'),
          L(36, 68, 'قدم أمامية', 'Pes anterior'), L(88, 43, 'الذيل', 'Cauda'),
        ],
      },
      {
        img: hippoKidneys,
        cap: 'كليتا فرس النهر (عينة محفوظة موصومة «كليتا فرس نهر» في متحف التشريح البيطري FMVZ USP). تظهر معهما أنابيب وكيس موصولان لم تُثبتهما بطاقة العينة، فلم تُوسم. النقطتان المرقمتان على الكليتين',
        credit: 'Wagner Souza e Silva / Museum of Veterinary Anatomy FMVZ USP', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Hippo_kidneys--_FMVZ_USP-07.jpg',
        labels: [
          L(35, 42, 'الكلية', 'Ren'), L(63, 41, 'الكلية', 'Ren'),
        ],
      },
      {
        img: hippoStomach,
        cap: 'معدة فرس النهر مفتوحة تظهر طياتها الداخلية (طبعة من مؤلف بوفون، القرن 18، Iconographia Zoologica — جامعة أمستردام). معدة فرس النهر أربع حجرات وفق الوصف المقارن في Crisp 1867 وArman & Field 1973: ردبان أماميان وحجرة متوسطة كبيرة ذات طيات هلالية وحجرة خلفية غدية؛ والتسمية هنا تفسير مقارن لأن النقش لا يحمل مفتاحًا لحروفه. النقطتان المرقمتان وأسماؤهما في القائمة أسفل الصورة',
        credit: 'Buffon / Iconographia Zoologica, University of Amsterdam', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Hippopotamus_amphibius_-_maag_-_1700-1880_-_Print_-_Iconographia_Zoologica_-_Special_Collections_University_of_Amsterdam_-_UBA01_IZ21900029.tif',
        labels: [
          L(50, 45, 'الحجرة الرئيسية (المتوسطة)', 'Ventriculus'), L(38, 17, 'ردب المعدة', 'Diverticulum ventriculi'),
        ],
      },
      {
        img: hippoStomachBuffonExt,
        cap: 'معدة فرس النهر من الخارج، بوجهيها السفلي (شكل 1) والعلوي (شكل 2): نقش أصلي برسم De Sève من الطبعة الأولى للمجلد الثاني عشر من تاريخ بوفون الطبيعي. في نص المجلد نفسه (ص 55-56) يصف دوبانتون معدة جنين فرس نهر — ويوضح أنه لم يرَ فرس نهر بالغًا — بأنها تبدو من الخارج ثلاثة أجزاء: أعمى كبير قاعه عند A وقاعدته بجوار المريء، وجزء رئيسي مطوّل يشبه قطعة من الأمعاء يمتد من A إلى البواب D، واستطالتان تشبهان الأعور: طويلة (G-H-I) تنشأ يمين المريء وتلتف إلى الخلف، وقصيرة (F-K) تخرج من مؤخر قاعدة الأعمى. التسميات مأخوذة من مفتاح نص الطبعة نفسها لحروف اللوحة (الأصل موسوم Pl. V بينما يشير النص إلى هذين الشكلين pl. IV، والمطابقة بالمحتوى). النقاط المرقمة وأسماؤها في القائمة أسفل الصورة',
        credit: 'De Sève / Buffon, Hist. nat. t.XII (Iconographia Zoologica, UvA)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Hippopotamus_amphibius_-_ingewanden_-_1700-1880_-_Print_-_Iconographia_Zoologica_-_Special_Collections_University_of_Amsterdam_-_UBA01_IZ21900015.tif',
        labels: [
          L(23.7, 7.9, 'المريء (E)', 'Œsophagus'),
          L(8.3, 10.7, 'قاع الأعمى الكبير (A)', 'Fundus caeci magni'),
          L(89.1, 17.4, 'الجزء الرئيسي المطوّل كالأمعاء (C)', 'Pars principalis'),
          L(27.2, 35.9, 'الاستطالة القصيرة الشبيهة بالأعور (F-K)', 'Prolongement court'),
          L(52.8, 42.1, 'الاستطالة الطويلة الشبيهة بالأعور (G-H-I)', 'Prolongement long'),
        ],
      },
      {
        img: hippoSkinExudate,
        cap: 'إفراز جلد فرس النهر («العرق الدموي») تحت المجهر، من لوحة في وقائع الجمعية الحيوانية بلندن (PZSL 1850). مفتاح اللوحة المطبوع عليها: A كريات عديمة اللون، B كريات ملونة',
        credit: 'W. Wing / PZSL 1850', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:PZSL1850PlateMammalia21.png',
        labels: [
          L(47, 35, 'كريات عديمة اللون (A)', 'Globuli decolores'), L(48, 53, 'كريات ملونة حمراء (B)', 'Globuli colorati'),
        ],
      },
      {
        img: hippoHeartWang,
        cap: 'قلب فرس النهر (Hippopotamus amphibius) من اللوحة (b–d) في دراسة Thomsen وآخرين (2025): (b) قلب بالغ من الجهة اليمنى، و(c) الجدار الحاجزي الأيسر لقلب مثبَّت مفتوح بشقّين عبر الأذين والبطين الأيسرين، وتظهر الحزمة اليسرى خطًا فاتحًا تحت الشغاف، و(d) الأذين الأيمن والبطين الأيمن مفتوحين من القلب المثبَّت نفسه، وهو من حيوان صغير السن. الحيوانات وُلدت في الأسر في حديقة حيوان كوبنهاغن، ولم يُخدَّر أو يُقتل أي منها لأجل الدراسة (العينات أُخذت بشكل انتهازي). حذفتُ اللوحة (a) المعدّلة عن صورة هيكل أخرى. شريط المقياس 5 سم، وحروف المؤلفين المطبوعة على الصورة لم تُحجب؛ الشارات المرقمة في الهامش الأسود موصولة بخطوط رفيعة. هذه الصورة تغطي القلب فقط وليست تشريحًا داخليًا كاملاً. أسماء الشارات في القائمة أسفل الصورة',
        credit: 'Thomsen MB et al. (2025), Experimental Physiology 110(12):1917-1927, Fig. 1b-d', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12665947/',
        labels: [
          L(19.6, 7.8, 'الحزمة الجيبية الأذينية (SAN)', 'Nodus sinuatrialis (SAN)', 23.2, 22.3),
          L(32.1, 7.8, 'الأذين الأيمن (RA)', 'Auricula dextra (RA)', 25.5, 34.7),
          L(47.3, 7.8, 'الأذين الأيسر (LA)', 'Atrium sinistrum (LA)', 47.3, 33.5),
          L(59.8, 7.8, 'الصمام ذو الشرفتين (التاجي، MV)', 'Valva mitralis (MV)', 53.0, 45.7),
          L(81.4, 7.8, 'الصمام ثلاثي الشرفات (TV)', 'Valva tricuspidalis (TV)', 86.4, 37.3),
          L(18.9, 93.9, 'البطين الأيمن (RV، القلب من الخارج)', 'Ventriculus dexter (RV)', 18.9, 72.3),
          L(45.0, 93.9, 'الحزمة اليسرى (LBB)', 'Crus sinistrum (LBB)', 45.0, 55.8),
          L(72.3, 93.9, 'البطين الأيمن (RV، القلب مفتوحًا)', 'Ventriculus dexter (RV), apertus', 72.3, 73.1),
        ],
      },
    ],
    signs: [
      'الأثر: أربع أصابع مستديرة منتشرة، شبيه بأثر الفيل لكن الأصابع ظاهرة فيه.',
      'علامات مميزة: «ممرات فرس النهر» (مسارات عريضة من الماء إلى المرعى تسلكها ليلًا).',
      'روثه ينثّره بذيله أثناء التغوط لتحديد نطاقه (muck-spreading).',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Hippopotamus' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Hippopotamus_amphibius_at_MAV-USP.jpg' },
      { label: 'صورة الكليتين (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Hippo_kidneys--_FMVZ_USP-07.jpg' },
      { label: 'لوحة إفراز الجلد (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:PZSL1850PlateMammalia21.png' },
      { label: 'Crisp 1867: تشريح فرس النهر (أرشيف الإنترنت، ملك عام)', href: 'https://archive.org/details/proceedingsofzoo1867zool' },
    ],
  },
  'Crocodylus niloticus': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('partial', 'لوحة أحشاء بمفتاح Geoffroy (1803): رئتان وتأمور وكبد ومعدة وأمعاء؛ + الرئتان والقلب في موضعه بعد إزالة التأمور (Schachner وآخرون 2013، صور عينات)؛ تفصيل حجرات القلب وبقية الأعضاء قيد الإضافة'),
      external: S('partial', 'صورة خارجية موسومة (تشوبي): أسنان متداخلة وعين وحراشف ظهرية وعرف ذيل وقدم خلفية'),
      tracks: S('ok', 'لوحة Stigand (أثر القدم الخلفية)'),
    },
    figures: [
      {
        img: crocodileSkeleton,
        cap: 'هيكل تمساح النيل (متحف التاريخ الطبيعي، لندن). النقاط المرقمة على أهم العظام وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Paul Williams (skenmy)', lic: 'CC BY 2.0',
        src: 'https://commons.wikimedia.org/wiki/File:Nile_crocodile_skeleton.jpg',
        labels: [
          L(12, 15, 'الجمجمة', 'Cranium'), L(10, 21, 'الفك السفلي', 'Mandibula'),
          L(26, 17, 'الفقرات الرقبية', 'Vv. cervicales'), L(42, 15, 'الفقرات الصدرية', 'Vv. thoracicae'),
          L(36, 27, 'الأضلاع', 'Costae'), L(31, 32, 'الطرف الأمامي', 'Extremitas anterior'),
          L(63, 31, 'الحوض', 'Pelvis'), L(58, 35, 'عظم الفخذ', 'Femur'),
          L(58, 43, 'قدم خلفية', 'Pes posterior'), L(75, 22, 'فقرات الذيل', 'Vv. caudales'),
        ],
      },
      {
        img: crocodileViscera,
        cap: 'أحشاء تمساح النيل — اللوحة XXXVI من مقالة Étienne Geoffroy Saint-Hilaire «ملاحظات تشريحية على تمساح النيل» (حوليات متحف التاريخ الطبيعي، المجلد الثاني، 1803)؛ الحيوان المشرَّح تمساح نيل أُحضر من مصر. مفتاح الحروف من نص المقالة نفسها (ص 52): الرئتان (A)، التأمور أي غلاف القلب (B)، فصّا الكبد (C)، العضلات الحجابية (D)، المعدة (E)، القناة المعوية (F)، عظمة القص وعضلاتها مرئية من الداخل (G). حرف H («الأعضاء نفسها من الأعلى») لم يُوسم لأن المفتاح لا يحدد له بنية مستقلة. النقاط المرقمة وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'E. Geoffroy, Ann. Mus. Hist. Nat. t. II (1803), pl. XXXVI', lic: 'ملك عام',
        src: 'https://archive.org/details/annalesdumusum02mus/page/n66/mode/2up',
        labels: [
          L(41.0, 33.2, 'الرئتان (A)', 'Pulmones'), L(49.4, 31.3, 'التأمور (B)', 'Pericardium'),
          L(40.0, 47.2, 'فصّا الكبد (C)', 'Lobi hepatis'), L(33.6, 56.8, 'العضلات الحجابية (D)', 'Mm. diaphragmatici'),
          L(48.7, 61.1, 'المعدة (E)', 'Gaster'), L(51.4, 76.4, 'القناة المعوية (F)', 'Canalis intestinalis'),
          L(66.0, 26.8, 'القص وعضلاته من الداخل (G)', 'Sternum'),
        ],
      },
      {
        img: crocodileExternal,
        cap: 'تمساح نيل في ضوء الصباح (منتزه تشوبي الوطني، بوتسوانا). النقاط المرقمة على ملامح خارجية ظاهرة في الصورة نفسها وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Diego Delso (delso.photo)', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Cocodrilo_del_Nilo_(Crocodylus_niloticus),_parque_nacional_de_Chobe,_Botsuana,_2018-07-28,_DD_86.jpg',
        labels: [
          L(23.5, 71, 'الأسنان المتداخلة ظاهرة والفم مغلق', 'Dentes interdigitati'), L(35.5, 55, 'العين', 'Oculus'),
          L(47, 42, 'صفوف الحراشف الظهرية المدرعة', 'Osteodermata dorsalia'),
          L(14, 53, 'أشواك عرف الذيل المزدوج', 'Crista caudalis'),
          L(85.5, 72, 'القدم الخلفية بأصابعها المخلبية', 'Pes posterior'),
        ],
      },
      {
        img: crocodileSpoorPlate,
        cap: 'لوحة أثر القدم الخلفية للتمساح «في الرمل الرطب الناعم» من كتاب Stigand (1909)، ويذكر نصًا: خمس أصابع في الأمامية وأربع في الخلفية، والخارجية أقصر',
        credit: 'C. H. Stigand (1909)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Central_African_game_and_its_spoor_(IA_centralafricanga00stig).pdf',
      },
      {
        img: crocodileLungsHeart,
        cap: 'تمساح النيل (Crocodylus niloticus)، من الشكل 2 في دراسة Schachner وHutchinson وFarmer (2013): (A) رئتان منفوختان من حيوان وزنه 1.01 كغ، منظر بطني والرأس إلى اليمين؛ (B) منظر بطني لحلقة القصبة الهوائية والقلب بعد إزالة التأمور من حيوان وزنه 10.1 كغ. السهمان للمؤلفين: يشيران إلى حلقة القصبة الهوائية أو غيابها في الحيوان الأصغر. العينات من مركز الحفظ والتربية «La ferme aux crocodiles» (بييرلات، فرنسا) وجُمعت بعد نفوقها لأسباب طبيعية بلا مرض تنفسي. شريط المقياس 1 سم. هذه الصورة لا تُسمّي أجزاء القلب، فاستخدمت الشارات للتعريف بالعضو فقط. أسماء الشارات في القائمة أسفل الصورة',
        credit: 'Schachner ER, Hutchinson JR, Farmer C (2013), PeerJ 1:e60, Fig. 2', lic: 'CC BY 3.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3628916/',
        labels: [
          L(93.6, 12.5, 'الرئتان (منظر بطني، حيوان 1.01 كغ)', 'Pulmones, visio ventralis', 34.9, 12.5),
          L(93.6, 24.6, 'أنبوب القصبة الهوائية عند الرئتين (السهم الأعلى في الصورة، ولا حلقة له في هذا الحيوان الصغير)', 'Trachea', 51.2, 31.1),
          L(93.6, 66.9, 'القلب (بعد إزالة التأمور، حيوان 10.1 كغ)', 'Cor', 32.6, 73.1),
          L(93.6, 82.5, 'حلقة القصبة الهوائية (سهم المؤلفين)', 'Ansa trachealis', 51.2, 83.6),
        ],
      },
    ],
    signs: [
      'الأثر: خمس أصابع في القدم الأمامية وأربع في الخلفية (حسب لوحة Stigand)، مع خط سحب الذيل بينها.',
      'علامات مميزة: أثر زحف البطن والذيل على الرمل والطين عند مداخل الماء (slides).',
      'جحور في ضفاف الأنهار، وبقايا فرائس متعفنة مخزونة تحت الماء.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Nile_crocodile' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Nile_crocodile_skeleton.jpg' },
      { label: 'لوحة الأحشاء (Geoffroy 1803، archive.org)', href: 'https://archive.org/details/annalesdumusum02mus/page/n66/mode/2up' },
    ],
  },
  'Acinonyx jubatus': {
    status: {
      skeleton: S('ok', 'هيكلان كاملان: صورة فوتوغرافية لعينة متحف بمسطرة 50 سم وتسميات مرقمة، ونقش بلانفيل جانبي بلا تسميات مطبوعة وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي حرة الترخيص موسومة لهذا النوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: cheetahSkelBlainville,
        cap: 'هيكل فهد صياد (Acinonyx jubatus) كامل من منظر جانبي، نقش من كتاب بلانفيل «Description iconographique comparée du squelette et du système dentaire des mammifères récents et fossiles» (باريس، بين 1839 و1864). نقش قديم لا صورة فوتوغرافية، ولا مقياس مرسوم على اللوحة ولا عنوان مطبوع عليها، ووصف الملف على كومنز يسميها هيكل فهد.',
        credit: 'Henri-Marie Ducrotay de Blainville', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Acinonyx_jubatus).jpg',
      },
      {
        img: cheetahSkeleton,
        cap: 'هيكل فهد صياد (Acinonyx jubatus) محضّر بتقنية نقع العظام (bone maceration، بحسب وصف الصورة) ومعروض في متحف التشريح البيطري، جامعة ساو باولو (FMVZ USP). النقاط المرقمة موضحة في القائمة أسفل الصورة. الصورة الأصلية من المتحف بلا أي تسميات؛ الأرقام والأسماء إضافة تحريرية على مناطق ظاهرة بوضوح فقط، أُسندت إلى مخطط هيكل مصنّف لقط منزلي (Felis catus، مرجع مقارن عام وليس للفهد) وفق المرجع في الروابط، ولم تُوضع تسميات لعظام الأطراف الفردية لأنها لم تُتحقق. مسطرة القياس 50 سم من الصورة الأصلية.',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Cheetah_%E2%80%9CAcinonyx_jubatus%E2%80%9D.jpg',
        labels: [
          L(5, 14.0, 'الجمجمة', 'Cranium', 17.7, 12.0),
          L(5, 38.0, 'الفقرات العنقية (منطقة)', 'Vv. cervicales', 26.2, 18.4),
          L(5, 62.0, 'الفك السفلي', 'Mandibula', 16.0, 20.5),
          L(5, 86.0, 'لوح الكتف', 'Scapula', 35.8, 29.1),
          L(95, 14.0, 'الحوض', 'Pelvis', 55.3, 26.6),
          L(95, 86.0, 'الأضلاع', 'Costae', 42.6, 30.4),
        ],
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Cheetah' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Cheetah_%E2%80%9CAcinonyx_jubatus%E2%80%9D.jpg' },
      { label: 'مرجع التسميات: مخطط هيكل القط المصنّف (Felis catus، CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Skeleton_diagram_of_a_cat.svg' },
    ],
  },
  'Connochaetes taurinus': {
    status: {
      skeleton: S('partial', 'صورة هيكل واحد كامل (منظر جانبي) لعينة معروضة بمتحف التشريح البيطري (FMVZ USP) وتسمّي الصورة النوع؛ لم نضف بعد صور عظام منفردة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي حرة الترخيص موسومة لهذا النوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: wildebeestSkeleton,
        cap: 'هيكل حيوان الجنو الأزرق (Connochaetes taurinus) محضّر بتقنية نقع العظام (bone maceration، بحسب وصف الصورة) ومعروض في متحف التشريح البيطري، جامعة ساو باولو (FMVZ USP). النقاط المرقمة موضحة في القائمة أسفل الصورة. الصورة الأصلية من المتحف بلا أي تسميات؛ الأرقام والأسماء إضافة تحريرية على مناطق ظاهرة بوضوح فقط، أُسندت إلى لوحة هيكل بقرة مصنّفة (Bos taurus، مرجع مقارن عام لحوافر مشقوقة وليس للجنو) وفق المرجع في الروابط، ولم تُوضع تسميات لعظام الأطراف الفردية لأنها لم تُتحقق. مسطرة القياس 50 سم من الصورة الأصلية.',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Gnu_skeleton_at_MAV-USP.jpg',
        labels: [
          L(5, 14.0, 'الفقرات العنقية (منطقة)', 'Vv. cervicales', 42.1, 23.8),
          L(5, 38.0, 'الجمجمة', 'Cranium', 32.1, 24.4),
          L(5, 62.0, 'لوح الكتف', 'Scapula', 54.3, 31.7),
          L(5, 86.0, 'الفك السفلي', 'Mandibula', 30.7, 36.0),
          L(95, 14.0, 'الحوض', 'Pelvis', 80.7, 31.7),
          L(95, 86.0, 'الأضلاع', 'Costae', 64.3, 36.6),
        ],
      },
      {
        img: wildebeestSkullAlbojubatus,
        cap: 'جمجمة الجنو أبيض اللحية من منظر أمامي، والاسم المطبوع تحت النقش: «Skull of Connochaetes albojubatus, ♂.» أي أنه ذكر (♂)، ولا تحمل اللوحة رقم صفحة مرجعية ولا مقياسًا مرسومًا، وهي نقش حبري لا صورة فوتوغرافية. ويظهر فيها: الجمجمة كاملة من الأمام بلا فك سفلي، والقرنان عريضان عند القاعدة ينحنيان إلى الجانبين ثم يرتفع طرفاهما، وخطم طويل ضيق، وأسنان الفك العلوي ظاهرة في أسفل النقش. وأما التعريف: «Connochaetes albojubatus» هو الجنو أبيض اللحية، وقاعدة بيانات الثدييات (سجل 1006134) تعدّ albojubatus داخل Connochaetes taurinus وتذكر أنه من الصور التي اعتبرها Groves وGrubb سنة 2011 أنواعًا مستقلة، فالنقش هنا يقع على جانب النوع الواحد لا على نوع منفصل؛ والاتحاد الدولي يقيّم النوع واحدًا (Connochaetes taurinus) غير مهدد بالانقراض في تقييم 7 يناير 2016 برقم e.T5229A163322525. ويذكر نص الصفحة نفسها أن توماس سنة 1892 أسس الاسم على رأس من مجموعة السيد F. J. Jackson، وأن المؤلفين يرون للشكل رتبة تحت نوع لا رتبة نوع، وهو ما استقر عليه التصنيف اليوم.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 1, p. 106, fig. 14', lic: 'ملك عام',
        src: 'https://archive.org/details/bookofantelopes21scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Blue_wildebeest' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Gnu_skeleton_at_MAV-USP.jpg' },
      { label: 'مرجع التسميات: هيكل البقرة المصنّف (Cutter 1875، ملك عام)', href: 'https://etc.usf.edu/clipart/50500/50510/50510_cow.htm' },
      { label: 'كتاب الظباء، المجلد الأول، ص 106: الجنو أبيض اللحية (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes21scla' },
      { label: 'قاعدة بيانات الثدييات: Connochaetes taurinus (وفيه albojubatus)', href: 'https://www.mammaldiversity.org/taxon/1006134/' },
      { label: 'تقييم الاتحاد الدولي: Connochaetes taurinus (2016)', href: 'https://www.iucnredlist.org/species/5229/163322525' },
    ],
  },
  'Pan troglodytes': {
    status: {
      skeleton: S('partial', 'صورة هيكل واحد كامل لعينة معروضة بمتحف التشريح البيطري (FMVZ USP) وتسمّي الصورة النوع؛ عمر العينة وجنسها غير مذكورين؛ لم نضف صور عظام منفردة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي حرة الترخيص موسومة لهذا النوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: chimpanzeeSkeleton,
        cap: 'هيكل شمبانزي (Pan troglodytes) محضّر بتقنية نقع العظام (bone maceration، بحسب وصف الصورة) ومعروض في متحف التشريح البيطري، جامعة ساو باولو (FMVZ USP). النقاط المرقمة موضحة في القائمة أسفل الصورة. الصورة الأصلية من المتحف بلا أي تسميات؛ الأرقام والأسماء إضافة تحريرية على مناطق ظاهرة بوضوح فقط ولم توضع تسميات لعظام فردية لأنها لم تُتحقق. المرجع المقارن للتسميات: عارض عظام eSkeletons (جامعة تكساس) للشمبانزي، رابط فقط دون نقل صور منه. مسطرة القياس 15 سم من الصورة الأصلية.',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Chimpanzee_%E2%80%9CPan_troglodytes%E2%80%9D_01.jpg',
        labels: [
          L(5, 14.0, 'الجمجمة', 'Cranium', 35.1, 10.8),
          L(5, 86.0, 'الفك السفلي', 'Mandibula', 33.9, 18.5),
          L(95, 14.0, 'الأضلاع', 'Costae', 43.5, 31.7),
          L(95, 86.0, 'الحوض', 'Pelvis', 61.9, 43.0),
        ],
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Chimpanzee' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Chimpanzee_%E2%80%9CPan_troglodytes%E2%80%9D_01.jpg' },
      { label: 'مرجع التسميات: عارض عظام الشمبانزي (eSkeletons، جامعة تكساس)', href: 'http://www.eskeletons.org/boneviewer/species/chimpanzee/region/skull/bone/mandible' },
    ],
  },
  'Tragelaphus oryx': {
    status: {
      skeleton: S('partial', 'صورة هيكل واحد كامل (منظر جانبي) لعينة معروضة بمتحف التشريح البيطري (FMVZ USP)؛ تسمّيها الصورة Taurotragus oryx وهو الاسم القديم المرادف لـ Tragelaphus oryx (الاسم المعتمد عند IUCN)'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي حرة الترخيص موسومة لهذا النوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: elandSkeleton,
        cap: 'هيكل الإيلاند الشائع (Tragelaphus oryx، ويسمّيه المتحف Taurotragus oryx) محضّر بتقنية نقع العظام (bone maceration، بحسب وصف الصورة) ومعروض في متحف التشريح البيطري، جامعة ساو باولو (FMVZ USP). النقاط المرقمة موضحة في القائمة أسفل الصورة. الصورة الأصلية من المتحف بلا أي تسميات؛ الأرقام والأسماء إضافة تحريرية على مناطق ظاهرة بوضوح فقط ولم توضع تسميات لعظام فردية لأنها لم تُتحقق. أُسندت إلى لوحة هيكل بقرة مصنّفة (Bos taurus، مرجع مقارن عام لحوافر مشقوقة وليس للإيلاند). مسطرة القياس 50 سم من الصورة الأصلية.',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Eland_skeleton_at_MAV-USP.jpg',
        labels: [
          L(5, 14.0, 'الحوض', 'Pelvis', 21.6, 36.6),
          L(5, 86.0, 'الأضلاع', 'Costae', 39.4, 39.0),
          L(95, 14.0, 'القرن', 'Cornu', 67.3, 6.1),
          L(95, 38.0, 'الجمجمة', 'Cranium', 76.0, 23.2),
          L(95, 62.0, 'الفقرات العنقية (منطقة)', 'Vv. cervicales', 61.5, 28.7),
          L(95, 86.0, 'الفك السفلي', 'Mandibula', 76.9, 29.9),
        ],
      },
      {
        img: elandSkull1895,
        cap: 'جمجمة بقرنيها من منظر أمامي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الرابع (1894–1900)، ص 205، والشكل المطبوع فوقه رقمه «Fig. 116». والعنوان المطبوع تحت النقش: «Skull and horns of Livingstone’s Eland, ♂. (P. Z. S. 1895, p. 690.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1895، ص 690. ويسمّي الكتاب هذا الحيوان إيلاند ليفينغستون (Livingstone’s Eland)، وهو اسم أُطلق على ظباء الإيلاند شمال نهر الزامبيزي؛ وقد قال نص الكتاب في الصفحة نفسها صراحةً إنه «يبدو من المستحيل تمامًا» معاملة إيلاند ليفينغستون نوعًا مستقلًا، فوضع أكثر مراجع إيلاند شمال الزامبيزي تحت Taurotragus oryx livingstonii، أي نويع من الإيلاند الشائع. وعلى التصنيف الحالي: قاعدة بيانات الثدييات تسرد «Livingstone’s Eland» ضمن الأسماء الشائعة لنوع Tragelaphus oryx ولا تجعله نوعًا، والاتحاد الدولي لا يقيّم له تقييمًا مستقلًا بل يقيّم Tragelaphus oryx وحده، بينما قواعد بيانات قديمة (مثل قاعدة التنوع الحيوي الناميبية) ما زالت تسرده نويعًا باسم Taurotragus oryx livingstonii (Sclater, 1864). فالنقش يخصّ، بهذا المعيار، عينة من الإيلاند الشائع Tragelaphus oryx. ويظهر في النقش: الجمجمة العلوية بلا فك سفلي، وقاعدة القرنين، والقرنان الطويلان الملتفان حلزونيًا بغلافهما القرني، والدرزات واضحة على سطح الجمجمة. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار، والنقش يبيّن عينة ذكر (♂).',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 4, p. 205, fig. 116 (after P. Z. S. 1895, p. 690)',
        lic: 'Public domain',
        src: 'https://archive.org/details/bookofantelopes418942scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Common_eland' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Eland_skeleton_at_MAV-USP.jpg' },
      { label: 'مرجع التسميات: هيكل البقرة المصنّف (Cutter 1875، ملك عام)', href: 'https://etc.usf.edu/clipart/50500/50510/50510_cow.htm' },
      { label: 'كتاب الظباء، المجلد الرابع، ص 205: إيلاند ليفينغستون (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes418942scla' },
      { label: 'قاعدة بيانات الثدييات: Tragelaphus oryx', href: 'https://www.mammaldiversity.org/taxon/1006280/' },
      { label: 'الاسم المعتمد (IUCN)', href: 'https://www.iucnredlist.org/species/22055/115166135/pdf' },
    ],
  },
  'Struthio camelus': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم بأرقام المؤلفين (Kassem وآخرون 2023): ذكر عمره سنتان وثلاثة أشهر من مزرعة نعام في مصر؛ السلالة الفرعية غير مذكورة؛ منظر جانبي واحد فقط'),
      internal: S('partial', 'الرئتان فقط (Makanya وDjonov 2024، نعام بالغ من مزرعة في كينيا)؛ بقية الأعضاء الداخلية لم نعثر لها في بحثنا حتى الآن على صورة حرة الترخيص موسومة للنوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: ostrichSkeleton,
        cap: 'هيكل ذكر نعام (Struthio camelus) عمره سنتان وثلاثة أشهر، منظر جانبي، من دراسة Kassem وTahon وKhalil وEl-Ayat (2023، BMC Veterinary Research)؛ حُضّر الهيكل بالنقع في هيدروكسيد البوتاسيوم 5% ثم رُكّب (بحسب المنهجية)، والأرقام الوردية مطبوعة في الصورة الأصلية من المؤلفين وليست إضافتنا، ومسطرة 10 سم من الصورة الأصلية. دليل المؤلفين: 1 الجمجمة (Skull)، 2 الفقرات العنقية، 3 الفقرات الصدرية، 4 العجز المندمج (Synsacrum)، 5 فقرات الذيل، 6 القص (Sternum)، 7 الأضلاع، 8 الحزام الصدري، 9 الجناح، 10 الحرقفة قبل الحُق (Preacetabular ilium)، 11 الحرقفة بعد الحُق (Post acetabular ilium)، 12 الإسك (Ischium)، 13 العانة (Pubis)، 14 عظم الفخذ (Femur)، 15 الرضفة القريبة، 16 الرضفة البعيدة، 17 الظنبوبي الرسغي (Tibiotarsus)، 18 الشظية (Fibula)، 19 مشط الرسغ (Tarsometatarsus)، 20 الإصبع الثالث، 21 الإصبع الرابع (الرقمان 19 و20 مكرران لأنهما يشيران إلى الرجلين معاً)',
        credit: 'Kassem MAM, Tahon RR, Khalil KM, El-Ayat MA (2023), BMC Vet Res, Fig. 1', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10401756/',
      },
      {
        img: ostrichLung,
        cap: 'رئتا النعام البالغ (Struthio camelus) من الشكل 1 في دراسة Makanya وDjonov (2024، Animals)، والحروف والأسهم مطبوعة في الصورة الأصلية من المؤلفين. (A) منظر ظهري للرئتين، (B) منظر جانبي للرئة اليسرى. L الرئة اليسرى وR اليمنى وهما صورتان مرآتيتان؛ PP المنطقة الرئوية القديمة المتطورة (paleopulmonic)؛ NP المنطقة الرئوية الجديدة القليلة التكوين (neopulmonic)؛ الأسهم السوداء (arrows) تشير إلى الأخاديد الضلعية (costal sulci)، والرؤوس السوداء (arrowheads) إلى تفرعات القصبات الثانوية الظهرية الجانبية الشفافة؛ الرأس الأبيض يدل على الاتجاه الجمجمي. الصورة للرئتين فقط',
        credit: 'Makanya A, Djonov V (2024), Animals 14(2):316, Fig. 1', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10812698/',
      },
      {
        img: ostrichScapulo,
        cap: 'الحزام الصدري (Scapulocoracoid) للنعام، الشكل 2 من Kassem وآخرون (2023): (A) الوجه الإنسي للعظم الأيسر، (B) منظر ذيلي للأيمن، (C) الوجه الوحشي للأيمن، (D) منظر جمجمي للحزامين مع القص. دليل المؤلفين: 1 Scapula، 2 Coracoid (2a الجناح القصي، 2b الجناح اللوحي)، 3 Sternum، 4 الحد الجمجمي للوح، 5 الحد الذيلي، 6 النهاية الذيلية (6a نصل اللوح)، 7 النهاية القريبة، 8 النتوء الأخرمي (Acromion)، 9 النتوء الحقاني للوح، 10 الحُق الحقاني (Glenoid cavity)، 11 الثقب الهوائي، 12 النتوء الغرابي العلوي، 13 الميزاب فوق الغرابي، 14 نافذة الغرابي (Coracoid fenestra)، 15 الزاوية الوحشية، 16 الزاوية الإنسية، 17 السطح المفصلي القصي، 18 النتوء الحقاني للغرابي. الأرقام الوردية مطبوعة في الصورة الأصلية من المؤلفين وليست إضافتنا، وهي من هيكل ذكر نعام (Struthio camelus) المذكور في الدراسة.',
        credit: 'Kassem MAM, Tahon RR, Khalil KM, El-Ayat MA (2023), BMC Vet Res, Fig. 2', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10401756/',
      },
      {
        img: ostrichWing,
        cap: 'عظام الجناح الأيمن للنعام، الشكل 3 من الدراسة نفسها: (A) منظر وحشي، (B) العضد من الجهة الإنسية، (C) الكعبرة والزند، (D) الزند منظر جمجمي، (E) العظم المشطي الرسغي (Carpometacarpus). من دليل المؤلفين: 1 Humerus، 2 Ulna، 3 Radius، 4 العظم الرسغي الزندي، 5 العظم الرسغي الكعبري، 6 العظم المشطي الأول، 7 الثاني، 8 الثالث، 9 الإصبع الأول (الأولي)، 10 الإصبع الثاني (الرئيسي)، 11 الإصبع الثالث (الصغير)، 12 رأس العضد، 17 العرف الدالي (Deltoid crest)، 18 العرف ذو الرأسين (Bicipital crest)، 35 النتوء المرفقي (Olecranon). بقية الأرقام حتى 44 في دليل المؤلفين بالدراسة. الأرقام الوردية مطبوعة في الصورة الأصلية من المؤلفين وليست إضافتنا، وهي من هيكل ذكر نعام (Struthio camelus) المذكور في الدراسة.',
        credit: 'Kassem MAM, Tahon RR, Khalil KM, El-Ayat MA (2023), BMC Vet Res, Fig. 3', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10401756/',
      },
      {
        img: ostrichPelvis,
        cap: 'الحزام الحوضي للنعام، الشكل 4 من الدراسة نفسها: (A) منظر وحشي، (B) منظر ظهري. دليل المؤلفين: 1 الجزء قبل الحُقي من الحرقفة (Preacetabular ilium)، 2 الجزء الحُقي، 3 الجزء بعد الحُقي، 4 الإسك (Ischium)، 5 العانة (Pubis)، 6 العجز المندمج (Synsacrum)، 7 الحفرة الحرقفية الظهرية، 8 الحُق (Acetabulum)، 9 Antitrochanter، 10 الحد الجمجمي للحرقفة، 11 الخطوط العضلية، 16 الثقب السدادي (Obturator foramen)، 17 النافذة الإسكية العانية، 20 الثلمة الحرقفية الإسكية، 21 النتوء المشطي، 22 الارتفاق العاني. بقية الأرقام حتى 25 في دليل المؤلفين. الأرقام الوردية مطبوعة في الصورة الأصلية من المؤلفين وليست إضافتنا، وهي من هيكل ذكر نعام (Struthio camelus) المذكور في الدراسة.',
        credit: 'Kassem MAM, Tahon RR, Khalil KM, El-Ayat MA (2023), BMC Vet Res, Fig. 4', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10401756/',
      },
      {
        img: ostrichTarso,
        cap: 'الظنبوبي المشطي (Tarsometatarsus) الأيسر للنعام، الشكل 11 من الدراسة نفسها: (A) السطح الظهري، (B) السطح الأخمصي، (C) السطح المفصلي القريب، (D) السطح المفصلي البعيد. دليل المؤلفين: 1 النهاية القريبة، 2 الجسم، 3 النهاية البعيدة، 4 الحُق الوحشي، 5 الحُق الإنسي، 6 الناتئ بين الحُقين، 7 الميزاب الرباطي، 8 Hypotarsus، 12 Crista tibialis cranialis، 13 Crista medianoplantaris، 18 المفصل الوحشي (للإصبع الرابع)، 19 المفصل الإنسي (للإصبع الثالث)، 20 الثلمة بين المفصلين، 21 القناة بين العظمية البعيدة. بقية الأرقام في دليل المؤلفين. الأرقام الوردية مطبوعة في الصورة الأصلية من المؤلفين وليست إضافتنا، وهي من هيكل ذكر نعام (Struthio camelus) المذكور في الدراسة.',
        credit: 'Kassem MAM, Tahon RR, Khalil KM, El-Ayat MA (2023), BMC Vet Res, Fig. 11', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10401756/',
      },
      {
        img: ostrichPedal,
        cap: 'أصابع قدم النعام اليمنى، الشكل 12 من الدراسة نفسها: (A) و(B) منظر وحشي وظهري، (C) و(D) السطح الأخمصي للسلامى الأولى. بحسب المؤلفين: DIII الإصبع الثالث، DIV الإصبع الرابع؛ أرقام الإصبع الثالث 1-4 هي سلامياته الأربع (الرمز 4 مع علامة الشرطة هو السلامى الرابعة مغطاة بمخلبها)، وأرقام الإصبع الرابع 5-9 هي سلامياته الخمس؛ 10 النهاية القريبة، 11 النهاية البعيدة. هذه عظام الأصابع وليست صورة أثر القدم، ولا يدل الشكل وحده على شكل الأثر. الأرقام الوردية مطبوعة في الصورة الأصلية من المؤلفين وليست إضافتنا، وهي من هيكل ذكر نعام (Struthio camelus) المذكور في الدراسة.',
        credit: 'Kassem MAM, Tahon RR, Khalil KM, El-Ayat MA (2023), BMC Vet Res, Fig. 12', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10401756/',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Ostrich' },
      { label: 'دراسة هيكل النعام (Kassem وآخرون 2023، BMC Vet Res، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10401756/' },
      { label: 'دراسة رئة النعام (Makanya وDjonov 2024، Animals، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10812698/' },
    ],
  },
  'Equus grevyi': {
    status: {
      skeleton: S('partial', 'صورة هيكل واحد كامل (منظر جانبي) لعينة معروضة بمتحف التشريح البيطري (FMVZ USP) وتسمّي الصورة النوع؛ لم نضف صور عظام منفردة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي حرة الترخيص موسومة لهذا النوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: zebraGrevySkeleton,
        cap: 'هيكل حمار غريفي الوحشي (Equus grevyi) محضّر بتقنية نقع العظام (bone maceration، بحسب وصف الصورة) ومعروض في متحف التشريح البيطري، جامعة ساو باولو (FMVZ USP). النقاط المرقمة موضحة في القائمة أسفل الصورة. الصورة الأصلية من المتحف بلا أي تسميات؛ الأرقام والأسماء إضافة تحريرية على مناطق ظاهرة بوضوح فقط ولم توضع تسميات لعظام فردية لأنها لم تُتحقق. أُسندت إلى لوحة هيكل حصان مصنّفة (Equus caballus، Vaughn 1904، مرجع مقارن لفصيلة الخيليات وليس لهذا النوع)؛ الصفيحة العريضة خلف الخطم هي فرع الفك السفلي (الحرف B في لوحة Vaughn). مسطرة القياس 50 سم من الصورة الأصلية.',
        credit: 'Museum of Veterinary Anatomy FMVZ USP', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Zebra_skeleton_at_MAV-USP.jpg',
        labels: [
          L(5, 14.0, 'الحوض', 'Pelvis', 21.3, 34.1),
          L(5, 86.0, 'الأضلاع', 'Costae', 36.8, 38.5),
          L(95, 14.0, 'الجمجمة', 'Cranium', 72.3, 11.0),
          L(95, 38.0, 'الفك السفلي', 'Mandibula', 68.1, 17.6),
          L(95, 62.0, 'الفقرات العنقية (منطقة)', 'Vv. cervicales', 57.9, 17.6),
          L(95, 86.0, 'لوح الكتف', 'Scapula', 45.9, 29.7),
        ],
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Grévy%27s_zebra' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Zebra_skeleton_at_MAV-USP.jpg' },
      { label: 'مرجع التسميات: هيكل الحصان المصنّف (Vaughn 1904، ملك عام)', href: 'https://etc.usf.edu/clipart/57400/57402/57402_horse.htm' },
    ],
  },

  'Tragelaphus strepsiceros': {
    status: {
      skeleton: S('partial', 'صورة هيكل واحد كامل (منظر جانبي) لعينة معروضة بمتحف التشريح البيطري (FMVZ USP) وتسمّي الصورة النوع؛ لم نضف صور عظام منفردة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي حرة الترخيص موسومة لهذا النوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: kuduSkeleton,
        cap: 'هيكل الكودو الكبير (Tragelaphus strepsiceros) محضّر بتقنية نقع العظام (bone maceration، بحسب وصف الصورة) ومعروض في متحف التشريح البيطري، جامعة ساو باولو (FMVZ USP). النقاط المرقمة موضحة في القائمة أسفل الصورة. الصورة الأصلية من المتحف بلا أي تسميات؛ الأرقام والأسماء إضافة تحريرية على مناطق ظاهرة بوضوح فقط ولم توضع تسميات لعظام فردية لأنها لم تُتحقق. أُسندت إلى لوحة هيكل بقرة مصنّفة (Bos taurus، Cutter 1875، مرجع مقارن عام لحوافر مشقوقة وليس لهذا النوع). مسطرة القياس 50 سم من الصورة الأصلية.',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Greater_kudu_skeleton_at_MAV-USP.jpg',
        labels: [
          L(5, 14.0, 'الجمجمة', 'Cranium', 21.5, 9.5),
          L(5, 38.0, 'الفك السفلي', 'Mandibula', 19.1, 16.0),
          L(5, 62.0, 'الفقرات العنقية (منطقة)', 'Vv. cervicales', 32.8, 23.7),
          L(5, 86.0, 'لوح الكتف', 'Scapula', 43.6, 27.2),
          L(95, 14.0, 'الحوض', 'Pelvis', 76.1, 30.8),
          L(95, 86.0, 'الأضلاع', 'Costae', 52.0, 36.7),
        ],
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Greater_kudu' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Greater_kudu_skeleton_at_MAV-USP.jpg' },
      { label: 'مرجع التسميات: هيكل البقرة المصنّف (Cutter 1875، ملك عام)', href: 'https://etc.usf.edu/clipart/50500/50510/50510_cow.htm' },
    ],
  },

  'Aepyceros melampus': {
    status: {
      skeleton: S('partial', 'صورة هيكل واحد كامل (منظر جانبي) لعينة معروضة بمتحف التشريح البيطري (FMVZ USP) وتسمّي الصورة النوع؛ لم نضف صور عظام منفردة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي حرة الترخيص موسومة لهذا النوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: impalaSkeleton,
        cap: 'هيكل الإمبالا (Aepyceros melampus) محضّر بتقنية نقع العظام (bone maceration، بحسب وصف الصورة) ومعروض في متحف التشريح البيطري، جامعة ساو باولو (FMVZ USP). النقاط المرقمة موضحة في القائمة أسفل الصورة. الصورة الأصلية من المتحف بلا أي تسميات؛ الأرقام والأسماء إضافة تحريرية على مناطق ظاهرة بوضوح فقط ولم توضع تسميات لعظام فردية لأنها لم تُتحقق. أُسندت إلى لوحة هيكل بقرة مصنّفة (Bos taurus، Cutter 1875، مرجع مقارن عام لحوافر مشقوقة وليس لهذا النوع). مسطرة القياس 50 سم من الصورة الأصلية.',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Impala_skeleton_at_MAV-USP.jpg',
        labels: [
          L(5, 14.0, 'الجمجمة', 'Cranium', 33.6, 27.2),
          L(5, 38.0, 'الفقرات العنقية (منطقة)', 'Vv. cervicales', 44.0, 30.1),
          L(5, 62.0, 'الفك السفلي', 'Mandibula', 32.8, 34.1),
          L(5, 86.0, 'لوح الكتف', 'Scapula', 53.6, 40.5),
          L(95, 14.0, 'الحوض', 'Pelvis', 81.6, 40.5),
          L(95, 86.0, 'الأضلاع', 'Costae', 60.8, 46.3),
        ],
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Impala' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Impala_skeleton_at_MAV-USP.jpg' },
      { label: 'مرجع التسميات: هيكل البقرة المصنّف (Cutter 1875، ملك عام)', href: 'https://etc.usf.edu/clipart/50500/50510/50510_cow.htm' },
    ],
  },

  'Oryx gazella': {
    status: {
      skeleton: S('partial', 'صورة هيكل واحد كامل (منظر جانبي) لعينة معروضة بمتحف التشريح البيطري (FMVZ USP) وتسمّي الصورة النوع؛ لم نضف صور عظام منفردة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي حرة الترخيص موسومة لهذا النوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: gemsbokSkeleton,
        cap: 'هيكل المها الأفريقي (Oryx gazella) محضّر بتقنية نقع العظام (bone maceration، بحسب وصف الصورة) ومعروض في متحف التشريح البيطري، جامعة ساو باولو (FMVZ USP). النقاط المرقمة موضحة في القائمة أسفل الصورة. الصورة الأصلية من المتحف بلا أي تسميات؛ الأرقام والأسماء إضافة تحريرية على مناطق ظاهرة بوضوح فقط ولم توضع تسميات لعظام فردية لأنها لم تُتحقق. أُسندت إلى لوحة هيكل بقرة مصنّفة (Bos taurus، Cutter 1875، مرجع مقارن عام لحوافر مشقوقة وليس لهذا النوع). مسطرة القياس 50 سم من الصورة الأصلية.',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Oryx_skeleton_at_MAV-USP.jpg',
        labels: [
          L(5, 14.0, 'القرن', 'Cornu', 34.6, 15.1),
          L(5, 38.0, 'الجمجمة', 'Cranium', 22.6, 33.0),
          L(5, 62.0, 'الفقرات العنقية (منطقة)', 'Vv. cervicales', 33.7, 36.8),
          L(5, 86.0, 'الفك السفلي', 'Mandibula', 21.2, 38.4),
          L(95, 14.0, 'لوح الكتف', 'Scapula', 41.8, 41.6),
          L(95, 50.0, 'الحوض', 'Pelvis', 76.9, 46.5),
          L(95, 86.0, 'الأضلاع', 'Costae', 51.0, 47.6),
        ],
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Gemsbok' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Oryx_skeleton_at_MAV-USP.jpg' },
      { label: 'مرجع التسميات: هيكل البقرة المصنّف (Cutter 1875، ملك عام)', href: 'https://etc.usf.edu/clipart/50500/50510/50510_cow.htm' },
    ],
  },

  'Hippotragus niger': {
    status: {
      skeleton: S('partial', 'صورة هيكل واحد كامل (منظر جانبي) لعينة معروضة بمتحف التشريح البيطري (FMVZ USP) وتسمّي الصورة النوع عبر وصفها وتصنيفها لا اسمها اللاتيني في الوصف؛ لم نضف صور عظام منفردة'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي حرة الترخيص موسومة لهذا النوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: sableSkeleton,
        cap: 'هيكل ظبي السيبل (Hippotragus niger؛ ينص وصف الصورة على "Sable antelope" ويحمل تصنيف Hippotragus niger) محضّر بتقنية نقع العظام (bone maceration، بحسب وصف الصورة) ومعروض في متحف التشريح البيطري، جامعة ساو باولو (FMVZ USP). النقاط المرقمة موضحة في القائمة أسفل الصورة. الصورة الأصلية من المتحف بلا أي تسميات؛ الأرقام والأسماء إضافة تحريرية على مناطق ظاهرة بوضوح فقط ولم توضع تسميات لعظام فردية لأنها لم تُتحقق. أُسندت إلى لوحة هيكل بقرة مصنّفة (Bos taurus، Cutter 1875، مرجع مقارن عام لحوافر مشقوقة وليس لهذا النوع). مسطرة القياس 50 سم من الصورة الأصلية.',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Sable_antelope_skeleton_at_MAV-USP.jpg',
        labels: [
          L(5, 14.0, 'القرن', 'Cornu', 28.0, 4.7),
          L(5, 32.0, 'الجمجمة', 'Cranium', 20.3, 23.4),
          L(5, 50.0, 'الفقرات العنقية (منطقة)', 'Vv. cervicales', 32.2, 24.6),
          L(5, 68.0, 'الفك السفلي', 'Mandibula', 21.2, 28.7),
          L(5, 86.0, 'لوح الكتف', 'Scapula', 43.6, 31.6),
          L(95, 14.0, 'الحوض', 'Pelvis', 75.4, 36.3),
          L(95, 86.0, 'الأضلاع', 'Costae', 52.5, 39.8),
        ],
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Sable_antelope' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Sable_antelope_skeleton_at_MAV-USP.jpg' },
      { label: 'مرجع التسميات: هيكل البقرة المصنّف (Cutter 1875، ملك عام)', href: 'https://etc.usf.edu/clipart/50500/50510/50510_cow.htm' },
    ],
  },
  'Lycaon pictus': {
    status: {
      skeleton: S('partial', 'الحجاج العظمي في الجمجمة فقط (Paszta وآخرون 2021)؛ لم نضف هيكلاً كاملاً بعد'),
      internal: S('partial', 'عضلات الكتف والعضد في الطرف الأمامي (Smith وآخرون 2020، ذكر بالغ) ثم كرة العين وطبقاتها (Paszta وآخرون 2021، أنثيان في الأسر)؛ بقية الأعضاء الداخلية لم نعثر لها في بحثنا حتى الآن على صورة موسومة حرة الترخيص'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: wildDogMedial,
        cap: 'عضلات الكتف والعضد الأيمن من الجهة الإنسية في الكلب البري الأفريقي (Lycaon pictus)، الشكل 2 من دراسة Smith وAdrian وKoshy وAlwiel وGrossman (2020، PeerJ)، من تشريح ذكر بالغ في الأسر. الأسماء اللاتينية مطبوعة في الصورة الأصلية من المؤلفين (مثل Subscapularis وBiceps brachii وBrachialis وLatissimus dorsi وTeres major وTriceps brachii بأرؤسه) وليست إضافتنا. الصورة تغطي الطرف الأمامي فقط.',
        credit: 'Smith HF, Adrian B, Koshy R, Alwiel R, Grossman A (2020), PeerJ 8:e9866, Fig. 2', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7482643/',
      },
      {
        img: wildDogLateral,
        cap: 'عضلات الكتف والعضد الأيمن من الجهة الوحشية في Lycaon pictus، الشكل 4 من الدراسة نفسها (Smith وآخرون 2020)، والأسماء مطبوعة في الصورة الأصلية من المؤلفين (مثل Trapezius وOmotransversarius وSupraspinatus وDeltoideus pars scapularis وpars acromialis وTriceps brachii وAnconeus). الخط المنقط يدل على Teres major بحسب المؤلفين. الصورة تغطي الطرف الأمامي فقط.',
        credit: 'Smith HF, Adrian B, Koshy R, Alwiel R, Grossman A (2020), PeerJ 8:e9866, Fig. 4', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7482643/',
      },
      {
        img: wildDogEye,
        cap: 'كرة العين لأنثيين من الكلب البري الأفريقي (Lycaon pictus، وتسميه الدراسة السلالة pictus) في الأسر، الشكل 1 من دراسة الحجاج والعين (PLOS ONE 2021). (a) و(b) رأسا الأنثيين، (c) منظر أمامي، (d) منظر جانبي، (e) و(f) السطح الداخلي للكرة. الرموز من المؤلفين: c القرنية، p البؤبؤ، s الصلبة، cb الجسم الهدبي، ch المشيمية، tp الطبقة العاكسة (Tapetum lucidum)، od القرص البصري، al محور، وmac وmic وmat وmit قياسات القرنية والكرة. الرموز مطبوعة في الصورة الأصلية وليست إضافتنا. الصورة تغطي العين فقط.',
        credit: 'Paszta W, Klećkowska-Nawrot JE, Goździewska-Harłajczuk K (2021), PLOS ONE, Fig. 1', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8055035/',
      },
      {
        img: wildDogOrbit,
        cap: 'الحجاج العظمي في جمجمة الكلب البري الأفريقي (Lycaon pictus)، الشكل 5 من الدراسة نفسها. (a-d, f) منظر جانبي للحجاج، (e) منظر ظهري للجمجمة. الرموز من المؤلفين: oc القناة البصرية، ef الثقب الغربالي، fr الثقب المدور، of الشق الحجاجي، raf الثقب الجناحي الأمامي، lf الثقب الدمعي، tf الحفرة البكرية، pc العرف الجناحي؛ والحروف A-I وF1-F3 قياسات المؤلفين. الرموز مطبوعة في الصورة الأصلية وليست إضافتنا. الصورة تغطي الحجاج فقط وليست هيكلاً كاملاً.',
        credit: 'Paszta W, Klećkowska-Nawrot JE, Goździewska-Harłajczuk K (2021), PLOS ONE, Fig. 5', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8055035/',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/African_wild_dog' },
      { label: 'دراسة تشريح الطرف الأمامي (Smith وآخرون 2020، PeerJ، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7482643/' },
    ],
  },
  'Orycteropus afer': {
    status: {
      skeleton: S('partial', 'عظام الطرف فقط (العضد والكعبرة والزند والفخذ والظنبوب والشظية) من عينة دون البلوغ (subadult) بحسب الدراسة (Legendre وBotha-Brink 2018)؛ لم نضف هيكلاً كاملاً بعد'),
      internal: S('partial', 'العين وكرة العين فقط (Peichl وآخرون 2025)؛ بقية الأعضاء الداخلية لم نعثر لها في بحثنا حتى الآن على صورة موسومة حرة الترخيص'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: aardvarkLimb,
        cap: 'عظام الطرف الأيمن للخلد الأفريقي (Orycteropus afer) من عينة دون البلوغ محفوظة (NMBF 12311، subadult بحسب نص الدراسة، منطقة Free State بحسب الجدول فيها)، الشكل 1 من Legendre وBotha-Brink (2018، PeerJ). (A) العضد (Humerus) و(B) الكعبرة (Radius) و(C) الزند (Ulna) و(D) الفخذ (Femur) و(E) الظنبوب والشظية (Tibia وFibula، ملتحمتان قريباً بحسب المؤلفين). كل العظام من الأمام ما عدا الزند من الجانب. أسماء العظام والمعالم مطبوعة في الصورة الأصلية من المؤلفين: Deltoid ridge وPectoral ridge وDeltopectoral tuberosity وRadial tuberosity وThird trochanter وPectineal tuberosity وAnterior crest. المستطيلات الحمراء مواضع أخذ المقاطع النسيجية من المؤلفين، والمقياس 1 سم. الصورة للأطراف فقط.',
        credit: 'Legendre LJ, Botha-Brink J (2018), PeerJ 6:e5216, Fig. 1', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6045922/',
      },
      {
        img: aardvarkEye,
        cap: 'عين الخلد الأفريقي (Orycteropus afer)، الشكل 3 من Peichl وآخرون (2025، PLOS ONE)، من حيوان نُفق في حديقة حيوان فرانكفورت (سمّته الدراسة aardvark 1). (A) العين سليمة من الأمام مع العضلات المستقيمة، (B) الجزء الأمامي مفتوحاً يظهر العدسة والجسم الهدبي، (C) كأس العين مفتوحاً يظهر قاع العين والشبكية، (D) بعد إزالة الشبكية يظهر المشيمية، (E) القرص البصري، (F, G) خلايا الظهارة الصبغية. الرموز مطبوعة من المؤلفين: d ظهري، v بطني، n أنفي، t صدغي، OD القرص البصري (Optic disc)، والمقاييس في الصورة. الصورة للعين فقط.',
        credit: 'Peichl L, Meimann S, Solovei I, et al. (2025), PLOS ONE, Fig. 3', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11932471/',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Aardvark' },
      { label: 'دراسة عظام الطرف (Legendre وBotha-Brink 2018، PeerJ، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6045922/' },
      { label: 'دراسة العين (Peichl وآخرون 2025، PLOS ONE، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11932471/' },
    ],
  },
  'Lemur catta': {
    status: {
      skeleton: S('ok', 'هيكل كامل واحد (نقش بوفون 1782) بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم؛ تعريف النوع من فهرس المجموعة لا من عنوان اللوحة المطبوع'),
      internal: S('partial', 'البنية تحت اللسان (Sublingua) فقط، تشريح عياني ومجهري (Pastor وآخرون 2025)؛ ليست صورة تشريح عامة للحيوان'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: lemurSkelBuffon,
        cap: 'هيكل ليمور ذي ذيل حلقي (Lemur catta) كامل من منظر جانبي، نقش يدوي التلوين من كتاب بوفون ودوبانتون «التاريخ الطبيعي» (المجلد الثالث عشر، اللوحة السادسة والثلاثون، 1782)، رسم جاك دي سيف ونقش C. F. Fritzsch. عنوان اللوحة المطبوع «Squelette du Mococo» وهو اسم فرنسي قديم، وتعريف النوع مأخوذ من فهرس مجموعة Iconographia Zoologica بجامعة أمستردام (الاسم اللاتيني القديم والحديث Lemur catta، والاسم الهولندي Ringstaartmaki) ومن ملاحظة بخط اليد على الورقة نفسها. نقش قديم لا صورة فوتوغرافية، والعظام بلا تسميات مطبوعة، ولا مقياس مرسوم على اللوحة.',
        credit: 'Jacques de Sève (رسم) وC. F. Fritzsch (نقش)، 1782', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Lemur_catta_-_skelet_-_1782_-_Print_-_Iconographia_Zoologica_-_Special_Collections_University_of_Amsterdam_-_UBA01_IZ19700041.tif',
      },
      {
        img: lemurSubVentral,
        cap: 'السطح البطني للبنية تحت اللسان (Sublingua) في عدة عينات من الليمور ذي الذيل الحلقي (Lemur catta)، الشكل 5 من Pastor وآخرون (2025، Animals). الصور (a-e) من عينات و(a′-e′) تكبيراً لها، و(f, g) صورتان بالمجهر الإلكتروني الماسح لطرف هذه البنية عند أنثى وذكر، و(f′, g′) رسمان للمؤلفين يلخصان فرق الجنسين في الطرف. المطبوع في الصورة من المؤلفين هو اسم النوع وجنس العينة (female أو male) ومقاييس الرسم فقط، ولا توجد أسماء أعضاء. نطاق الصورة: بنية صغيرة تحت اللسان وليست تشريحاً عاماً للحيوان. العينات من حيوانات حديقة نفقت لأسباب طبيعية بحسب المؤلفين.',
        credit: 'Pastor JF, Muchlinski MN, Potau JM, et al. (2025), Animals 15(2):275, Fig. 5', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11760434/',
      },
      {
        img: lemurSubHisto,
        cap: 'البنية الداخلية للبنية تحت اللسان (Sublingua) في Lemur catta بصبغة Masson trichrome، الشكل 4 من الدراسة نفسها. (a) صورة عيانية للبنية تحت اللسان مع خطوط مستويات المقاطع، و(b-e) المقاطع العرضية المجهرية عند هذه المستويات. المطبوع من المؤلفين هو حروف المستويات واسم النوع فقط. نطاق الصورة: تشريح مجهري لبنية تحت اللسان وليس تشريحاً عاماً.',
        credit: 'Pastor JF, Muchlinski MN, Potau JM, et al. (2025), Animals 15(2):275, Fig. 4', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11760434/',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Ring-tailed_lemur' },
      { label: 'دراسة البنية تحت اللسان عند الليمور (Pastor وآخرون 2025، Animals، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11760434/' },
    ],
  },
  'Crocuta crocuta': {
    status: {
      skeleton: S('partial', 'الجمجمة والفك السفلي فقط بنقاط القياس الموسومة من المؤلفين (Stegmann وآخرون 2026)؛ لم نضف هيكلاً كاملاً بعد'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: hyenaSkull,
        cap: 'جمجمة الضبع المرقط (Crocuta crocuta) وفكها السفلي، الشكل 3 من دراسة Stegmann وBadenhorst وBorawski وPoradowski وJaneczek وMucha وKlećkowska-Nawrot (2026، BMC Veterinary Research)، وهو مثال المؤلفين لتوضيح القياسات. (a) منظر ظهري، (b) منظر قاعدي، (c) منظر جانبي أيمن، (d) منظر قفوي، (e) الفك السفلي. الرموز الحمراء مطبوعة من المؤلفين وهي نقاط قياس عظمية: A Akrokranion، B Basion، Cr Coronion، Ect Ectorbitale، Ent Entorbitale، Eu Euryon، F منتصف الجبهة، Id Infradentale، N Nasion، O Opisthion، Ot Otion، P Prosthion، Po Palatinoorale، Rh Rhinion، S Synsphenion، St Staphylion، Zy Zygion. الأرقام والخطوط مطبوعة من المؤلفين ولم ننقل تعريف الأرقام. المقياس الأصفر 1 سم. الصورة للجمجمة والفك فقط.',
        credit: 'Stegmann K, Badenhorst S, Borawski W, et al. (2026), BMC Vet Res, Fig. 3', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12918353/',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Spotted_hyena' },
      { label: 'دراسة جمجمة وقياسات الضبع المرقط وأقاربه (Stegmann وآخرون 2026، BMC Vet Res، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12918353/' },
    ],
  },
  'Papio anubis': {
    status: {
      skeleton: S('partial', 'صورة مؤقتة بانتظار لوحة علمية أفضل: صورة فوتوغرافية لجمجمتين، ذكر وأنثى، في متحف التاريخ الطبيعي بلندن، بمنظر أمامي فقط، بلا تسميات مطبوعة على العظام وبلا مقياس مرسوم؛ الجمجمة فقط بلا هيكل كامل، وتُستبدل إذا ظهرت لوحة منشورة'),
      internal: S('partial', 'عضلة وأوتار الساعد الراحية البعيدة قرب المعصم فقط (Landfald وآخرون 2026)؛ ليست تشريحاً عاماً للحيوان'),
      external: S('pending', 'لم نضف صورة تشريح خارجي موسومة بعد'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: papioSkullsNHM,
        cap: 'جمجمتا بابون زيتوني (Papio anubis)، ذكر وأنثى، في متحف التاريخ الطبيعي بلندن. صورة فوتوغرافية داخل خزانة عرض خلف زجاج، بمنظر أمامي فقط: لا منظر جانبي ولا فك سفلي منفصل، ولا مقياس مرسوم ولا تسميات على العظام، وفي خلفيتها زوار ولوحة تعريف. حدّة الأصل 800×600 بكسل، وهي أقل من لوحات هذا القسم، فالتفصيل يظهر عند فتح الصورة بالحجم الكامل.',
        credit: 'Emőke Dénes، متحف التاريخ الطبيعي بلندن', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Papio_anubis_skulls.jpg',
      },
      {
        img: baboonForearm,
        cap: 'منظر راحي للساعد البعيد والرسغ في البابون الزيتوني (Papio anubis)، الشكل 2 من Landfald وDiogo وRuzik وCavalcante وAbreu وCiechanowska وOlewnik (2026، Biology). الاختصارات مطبوعة من المؤلفين: PLT وتر العضلة الراحية الطويلة، FCRT وتر عضلة ثني الرسغ الكعبرية، FCU عضلة ثني الرسغ الزندية، FDST أوتار عضلة ثني الأصابع السطحية، MN العصب المتوسط، PA اللفافة الراحية. يقول المؤلفون إن وتر PLT يمر سطحياً على الخط الأوسط بينما يقع العصب المتوسط تحته عند مستوى الرسغ. مقياس الرسم كما هو مطبوع في الصورة، لكن دقته محل شك (تنبيه من فريق التحرير) فلا يُعتمد عليه في القياس. الصورة تغطي الساعد البعيد فقط وليست تشريحاً عاماً.',
        credit: 'Landfald IC, Diogo R, Ruzik K, et al. (2026), Biology 15(7):562, Fig. 2', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13071963/',
      },
      {
        img: baboonPalm,
        cap: 'نمطان لبنية العضلة الراحية الطويلة البعيدة في Papio anubis، الشكل 1 من الدراسة نفسها: (A) النمط الأول بوتر واحد يصل إلى اللفافة الراحية، (B) النمط الثاني حيث ينقسم الوتر قرب نهايته إلى شريطين. الاختصارات من المؤلفين: PLM العضلة الراحية الطويلة، PLT وترها، FCR وFCU عضلتا ثني الرسغ الكعبرية والزندية، FCRT وFCUT وتراهما، PA اللفافة الراحية. العينات مواد أرشيفية من مجموعة التشريح في جامعة لودز الطبية بحسب المؤلفين. مقياس الرسم المطبوع محل شك (تنبيه من فريق التحرير) فلا يُعتمد عليه في القياس. الصورة تغطي هذه العضلة فقط.',
        credit: 'Landfald IC, Diogo R, Ruzik K, et al. (2026), Biology 15(7):562, Fig. 1', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13071963/',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Olive_baboon' },
      { label: 'دراسة العضلة الراحية الطويلة عند البابون الزيتوني (Landfald وآخرون 2026، Biology، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13071963/' },
    ],
  },

  'Equus quagga': {
    status: {
      skeleton: S('ok', 'هيكل كامل واحد، لكنه لنموذج السلالة Equus quagga burchellii (نقش بلانفيل جانبي) بلا تسميات مطبوعة وبلا مقياس مرسوم؛ لا هيكل موسوم على مستوى النوع كله'),
      internal: S('partial', 'الجيب الأنفي (Nasal diverticulum) فقط في سلالة Grant’s zebra (Equus quagga boehmi) من حديقة حيوان (Jang وAhn 2026)؛ ليست تشريحاً عاماً'),
      external: S('partial', 'منطقة المنخر فقط في الصورة نفسها؛ ليست صورة خارجية كاملة'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: zebraSkelBlainville,
        cap: 'هيكل حمار وحشي سهلي (Equus quagga) كامل من منظر جانبي، واللوحة تخص السلالة Equus quagga burchellii (حمار وحشي برشل) كما يسميها المصدر، من كتاب بلانفيل «Description iconographique comparée du squelette et du système dentaire des mammifères récents et fossiles» (باريس، بين 1839 و1864). نقش قديم لا صورة فوتوغرافية، ولا مقياس مرسوم على اللوحة ولا عنوان مطبوع عليها، ووصف الملف على كومنز يسميها هيكل حمار وحشي برشل.',
        credit: 'Henri-Marie Ducrotay de Blainville', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_%28Equus_quagga_burchellii%29.jpg',
      },
      {
        img: zebraND,
        cap: 'الجيب الأنفي (Nasal diverticulum، ND) في حمار وحشي من سلالة Grant’s zebra، وهي السلالة Equus quagga boehmi من النوع Equus quagga (الحمار الوحشي السهلي)، الشكل 1 من Jang وAhn (2026، Journal of Veterinary Science)؛ الجثث من حديقة حيوان في بوسان بكوريا الجنوبية بحسب المؤلفين. (A) الشكل الخارجي للجانب الأيسر بعد الحقن بالسيليكون، (B) السطح الداخلي بعد إزالة قالب السيليكون، (C) و(D) منظران جانبي وإنسي لقالب السيليكون، (E) مواقع القياس، (F) الأجزاء المستخدمة لقياس الحجم. الرموز من المؤلفين: السهم الأصفر زاوية الثلمة الأنفية القاطعة، السهم الأسود الثنية المتموجة، رأس السهم الأبيض الفتحة الأنفية الدمعية، NV الدهليز الأنفي، NDCr الجزء الجمجمي من الجيب، NDCdv الجزء الذيلي البطني، Cr جمجمي، Cd ذيلي، D ظهري، V بطني، والمقياس 5 سم. الصورة تغطي الجيب الأنفي فقط، وهي لسلالة فرعية من النوع وليست لأي نوع آخر من الحمير الوحشية.',
        credit: 'Jang YJ, Ahn D (2026), J Vet Sci 27:e50, Fig. 1', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13655569/',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Plains_zebra' },
      { label: 'دراسة الجيب الأنفي في Grant’s zebra (Jang وAhn 2026، J Vet Sci، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13655569/' },
    ],
  },
  'Heterocephalus glaber': {
    status: {
      skeleton: S('partial', 'إعادة بناء ثلاثية الأبعاد من تصوير مقطعي دقيق للجمجمة والفك السفلي مع العضلات الماضغة، بمسطرة 5 مم في وصف المصدر وتسميات مطبوعة للعضلات؛ الجمجمة فقط بلا هيكل كامل'),
      internal: S('partial', 'عضلات المضغ في الرأس فقط (إعادة بناء ثلاثية الأبعاد من التصوير المقطعي الدقيق، Cox & Faulkes 2014)؛ ليست تشريحاً داخلياً كاملاً'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: nakedMoleRatSkull,
        cap: 'جمجمة الجرذ الخلد العاري (Heterocephalus glaber) وفكها السفلي في منظر جانبي أيمن، إعادة بناء ثلاثية الأبعاد من تصوير مقطعي دقيق، والعضلات الماضغة ملونة فوق العظم: t = الصدغي، dm = المبضعي العميق، sm = المبضعي السطحي، iozm = الوجني الفكي تحت الحجاج. الشكل 1 من Cox وFaulkes (2014) في PeerJ، والمصدر يذكر مسطرة 5 مم في وصف الشكل. رسم حاسوبي لا صورة فوتوغرافية، والجمجمة والفك فقط بلا هيكل ما بعد الجمجمة.',
        credit: 'Cox PG وFaulkes CG (2014), PeerJ 2:e448, Fig. 1', lic: 'CC BY 4.0',
        src: 'https://peerj.com/articles/448/',
      },
      {
        img: nakedMoleratMuscles,
        cap: 'عضلات المضغ في الجمجمة والفك السفلي، منظر جانبي أيمن لإعادة بناء ثلاثية الأبعاد، الجرذ الخلد العاري Heterocephalus glaber (الشكل 1، Cox & Faulkes 2014). الرموز كما في المصدر: t العضلة الصدغية (Temporalis)، dm العضلة الماضغة العميقة (Deep masseter)، sm العضلة الماضغة السطحية (Superficial masseter)، iozm العضلة الوجنية الفكية السفلية تحت الحجاجية (Infraorbital zygomaticomandibularis). مقياس الرسم 5 مم. عضلات المضغ فقط.',
        credit: 'Cox & Faulkes (2014), PeerJ 2:e448, Fig. 1', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4081180/',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Naked_mole-rat' },
      { label: 'عضلات المضغ في الجرذ الخلد العاري (Cox & Faulkes 2014، PeerJ، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4081180/' },
    ],
  },

  'Hystrix cristata': {
    status: {
      skeleton: S('ok', 'هيكل كامل واحد (نقش Pander جانبي داخل حدود الجسم المظللة) بلا تسميات مطبوعة وبلا مقياس مرسوم'),
      internal: S('partial', 'الدماغ والرأس فقط (تصوير بالرنين المغناطيسي لرأس النيص المتوج، Morales-Bordon وآخرون 2023)؛ ليست تشريحاً داخلياً كاملاً'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: porcupineSkelPander,
        cap: 'هيكل نيص متوج (Hystrix cristata) كامل من منظر جانبي، مرسوم داخل حدود الجسم المظللة، من كتاب Pander وd\'Alton «Die vergleichende Osteologie» (1821). نقش قديم لا صورة فوتوغرافية، ولا مقياس مرسوم على اللوحة، ووصف الملف على كومنز يسميها هيكل نيص متوج.',
        credit: 'Christian Heinrich Pander وEduard Joseph d\'Alton', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Die_vergleichende_Osteologie_%281821%29_Hystrix_cristata.jpg',
      },
      {
        img: porcupineMRI,
        cap: 'صورة رنين مغناطيسي (T2W) سهمية (A) وجانب سهمية (B) لرأس النيص المتوج Hystrix cristata، الشكل 8 من Morales-Bordon وآخرين (2023). الرموز كما طُبعت في المصدر، وقائمة اختصاراتها الكاملة في الورقة. العينات: جثث نيص بالغة من حديقة حيوان (جزر الكناري). الدماغ والرأس فقط.',
        credit: 'Morales-Bordon et al. (2023), Animals 13:2551, Fig. 8', lic: 'CC BY 4.0',
        src: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10451156/',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Crested_porcupine' },
      { label: 'تشريح رأس النيص المتوج بالمقاطع والرنين (Morales-Bordon وآخرون 2023، Animals، CC BY 4.0)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10451156/' },
    ],
  },
  'Suricata suricatta': {
    status: {
      skeleton: S('partial', 'صورة جمجمة فقط، من مجموعة متحف فيسبادن؛ لا ترميز في الصورة ولم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: suricataSkull,
        cap: 'جمجمة ميركات (Suricata suricatta)، منظر أمامي، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden)، تاريخ التصوير 2011-03-10 كما في ملف المصدر. الصورة مقتطعة من الأصل وبلا ترميز من المصدر ولم نضف عليها تسميات. الجمجمة فقط.',
        credit: 'Klaus Rassinger وGerhard Cammerer، Museum Wiesbaden (مقتطعة)', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Suricata_suricatta_01_MWNH_1514.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Meerkat' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Suricata_suricatta_01_MWNH_1514.jpg' },
    ],
  },
  'Mandrillus sphinx': {
    status: {
      skeleton: S('partial', 'صورة جمجمة فقط، من مجموعة متحف فيسبادن؛ لا ترميز في الصورة ولم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: mandrillSkull,
        cap: 'جمجمة الماندريل (Mandrillus sphinx)، منظر أمامي، عينة من مجموعة متحف فيسبادن (Museum Wiesbaden)، تاريخ التصوير 2011-03-10 كما في ملف المصدر. بلا ترميز من المصدر ولم نضف عليها تسميات. الجمجمة فقط.',
        credit: 'Klaus Rassinger وGerhard Cammerer، Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Mandrillus_spinx_01_MWNH_197.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Mandrill' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Mandrillus_spinx_01_MWNH_197.jpg' },
    ],
  },
  'Procavia capensis': {
    status: {
      skeleton: S('partial', 'هيكل عظمي كامل مركّب في متحف، بلا ترميز للعظام؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: hyraxSkeleton,
        cap: 'هيكل عظمي كامل مركّب لوبر الصخور Procavia capensis، منظر جانبي، في معرض متحف (الصورة بتاريخ 2008-07-06؛ اسم المتحف غير مذكور في ملف المصدر). اللافتة الظاهرة في الصورة نفسها تحمل اسم النوع، ولم نضف أي تسميات للعظام. هيكل عظمي مركّب لعينة واحدة فقط.',
        credit: 'Cliff (Flickr/Commons)', lic: 'CC BY 2.0',
        src: 'https://commons.wikimedia.org/wiki/File:Procavia_capensis_skeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Rock_hyrax' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY 2.0)', href: 'https://commons.wikimedia.org/wiki/File:Procavia_capensis_skeleton.jpg' },
    ],
  },
  'Latimeria chalumnae': {
    status: {
      skeleton: S('partial', 'صورة أشعة سينية كاملة لعينة واحدة من Latimeria chalumnae بلا ترميز من المصدر (Raredon، مؤسسة سميثسونيان)؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لا ينطبق على سمكة بحرية عميقة؛ لم نعثر على صورة أثر'),
    },
    figures: [
      {
        img: latimeriaXray,
        cap: 'صورة أشعة سينية لعينة من سمكة الكولاكانث Latimeria chalumnae. الصورة بلا ترميز من المصدر ولم نضف عليها تسميات، والمصدر لا يذكر زاوية التصوير ولا بيانات العينة. أشعة سينية لعينة واحدة فقط.',
        credit: 'Sandra Raredon, Smithsonian Institution', lic: 'Public domain (PD-USGov-SI)',
        src: 'https://commons.wikimedia.org/wiki/File:Latimeria_chalumnae_X-ray.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Coelacanth' },
      { label: 'ملف الصورة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Latimeria_chalumnae_X-ray.jpg' },
    ],
  },
  'Python sebae': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط (رسم موسوم من موسوعة بريتانيكا 1911، Gadow)؛ لم نعثر في بحثنا حتى الآن على رسم هيكل كامل حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: pythonSkull,
        cap: 'جمجمة الثعبان الصخري الأفريقي Python sebae، منظر جانبي، رسم هانز فريدريش غادو (Hans Friedrich Gadow) في موسوعة بريتانيكا (الطبعة 11، 1911). الرموز الحرفية المطبوعة في الرسم من المصدر، وقائمة اختصاراته (مع أسمائها بالعربية) في الدليل تحت الصورة؛ لم نضف أي رموز على الصورة نفسها؛ جمجمة فقط، وتسميات 1911 قد تختلف عن المصطلحات الحديثة.',
        labels: [
          L(-1,-1,'العظم المفصلي','ar · articular'),
          L(-1,-1,'عظم العمود الأذني (مكتوب c.a في الرسم)','ca · columella auris'),
          L(-1,-1,'الحرشفي','s · squamosal'),
          L(-1,-1,'أمام الأذني','po · proötic'),
          L(-1,-1,'الجداري','p · parietal'),
          L(-1,-1,'الرمز موجود في الصورة، وقائمة المصدر تكتبه بخطأ طباعي، فتركناه بلا ترجمة','ps · postiiontal'),
          L(-1,-1,'الجبهي','f · frontal'),
          L(-1,-1,'أمام الجبهي','pr · prefrontal'),
          L(-1,-1,'الفك العلوي','m · maxilla'),
          L(-1,-1,'الصدفة الأنفية','tb · turbinal'),
          L(-1,-1,'أمام الفك العلوي','pm · premaxilla'),
          L(-1,-1,'المربعي','q · quadrate'),
          L(-1,-1,'الجناحي','pt · pterygoid'),
          L(-1,-1,'العرضي','t · transversum'),
          L(-1,-1,'العظم السني','d · dentary'),
        ],
        credit: 'Gadow H., Encyclopædia Britannica 11th ed. (1911), v. 23, p. 152, fig. 23', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:EB1911_Reptiles_-_Skull_of_Python_sebae.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/African_rock_python' },
      { label: 'ملف الصورة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:EB1911_Reptiles_-_Skull_of_Python_sebae.jpg' },
    ],
  },
  'Felis lybica': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط (صورة متحفية بلا ترميز للعظام)؛ لم نعثر في بحثنا حتى الآن على رسم هيكل كامل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: wildcatSkull,
        cap: 'جمجمة القط البري الأفريقي، منظر أمامي، من مجموعة متحف فيسبادن. وصف ملف المصدر يسميها Felis silvestris lybica، وهو الاسم الأقدم للنوع نفسه؛ فمراجعة مجموعة خبراء القطط في الاتحاد الدولي لحفظ الطبيعة (2017) تعدّ Felis lybica نوعاً مستقلاً. موقع جمع العينة غير مذكور في المصدر، ولم نضف أي تسميات للعظام. جمجمة واحدة من منظر واحد فقط.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden (2011-03-10)', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Felis_silvestris_lybica_01_MWNH_1347.JPG',
      },
    ],
    signs: [],
    refs: [
      { label: 'مجموعة خبراء القطط (IUCN): القط البري الأفريقي', href: 'https://www.catsg.org/living-species-africanwildcat' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Felis_silvestris_lybica_01_MWNH_1347.JPG' },
    ],
  },
  'Xenopus laevis': {
    status: {
      skeleton: S('partial', 'ثلاث لوحات جمجمة موسومة (ظهري وبطني وجانبي) من مرجع تشريحي قديم، والجمجمة فقط بلا هيكل كامل؛ بلا مقياس مرسوم'),
      internal: S('partial', 'ثلاثة رسوم توضيحية لتشريح بطني للضفدع المخلبي الأفريقي (الجهاز الهضمي والدوري، والجهاز البولي التناسلي الأنثوي والذكري) بلا تسميات من المصدر؛ لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: xenSkullDorsal,
        cap: 'Fig. 15: منظر ظهري لجمجمة الضفدع المخلبي (Xenopus laevis) إلى جانب جمجمة الضفدع الشائع. نقش خطي من كتاب Gilchrist وvon Bonde «Dissection of the Platana and the Frog» (نسخة مشروع غوتنبرغ، كتاب 48981)، واللوحة مقارنة: الضفدع المخلبي على اليسار والضفدع الشائع على اليمين. الرسم بلا مقياس مرسوم، والتسميات مطبوعة على اللوحة.',
        credit: 'J. D. F. Gilchrist وCecil von Bonde', lic: 'ملك عام',
        src: 'https://www.gutenberg.org/files/48981/48981-h/48981-h.htm',
      },
      {
        img: xenSkullVentral,
        cap: 'Fig. 16: منظر بطني لجمجمة الضفدع المخلبي (Xenopus laevis) إلى جانب جمجمة الضفدع الشائع. نقش خطي من كتاب Gilchrist وvon Bonde «Dissection of the Platana and the Frog» (نسخة مشروع غوتنبرغ، كتاب 48981)، واللوحة مقارنة: الضفدع المخلبي على اليسار والضفدع الشائع على اليمين. الرسم بلا مقياس مرسوم، والتسميات مطبوعة على اللوحة.',
        credit: 'J. D. F. Gilchrist وCecil von Bonde', lic: 'ملك عام',
        src: 'https://www.gutenberg.org/files/48981/48981-h/48981-h.htm',
      },
      {
        img: xenSkullSide,
        cap: 'Fig. 17: منظر جانبي لجمجمة الضفدع المخلبي (Xenopus laevis) مع الفك السفلي، إلى جانب الضفدع الشائع. نقش خطي من كتاب Gilchrist وvon Bonde «Dissection of the Platana and the Frog» (نسخة مشروع غوتنبرغ، كتاب 48981)، واللوحة مقارنة: الضفدع المخلبي على اليسار والضفدع الشائع على اليمين. الرسم بلا مقياس مرسوم، والتسميات مطبوعة على اللوحة.',
        credit: 'J. D. F. Gilchrist وCecil von Bonde', lic: 'ملك عام',
        src: 'https://www.gutenberg.org/files/48981/48981-h/48981-h.htm',
      },
      {
        img: xenopusDigestive,
        cap: 'الضفدع المخلبي الأفريقي Xenopus laevis بعد التشريح: الجهاز الدوري والهضمي (عنوان المصدر). رسم توضيحي بلا أي تسميات من المصدر ولم نضف عليه تسميات. منظر بطني لضفدع مشرَّح. رسم واحد فقط.',
        credit: 'DBCLS (تصميم Yukiyo Yamatani حسب صفحة TogoTV)', lic: 'CC BY 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:202107_Anatomy_of_an_African_clawed_frog_circulatory_and_digestive_systems.svg',
      },
      {
        img: xenopusFemale,
        cap: 'الضفدع المخلبي الأفريقي Xenopus laevis بعد التشريح: الجهازان البولي والتناسلي لدى الأنثى (عنوان المصدر). رسم توضيحي بلا أي تسميات من المصدر ولم نضف عليه تسميات. منظر بطني لضفدع مشرَّح. أنثى فقط.',
        credit: 'DBCLS (تصميم Yukiyo Yamatani حسب صفحة TogoTV)', lic: 'CC BY 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:202107_Anatomy_of_an_African_clawed_frog_female_urinary_and_reproductive_system.svg',
      },
      {
        img: xenopusMale,
        cap: 'الضفدع المخلبي الأفريقي Xenopus laevis بعد التشريح: الجهازان البولي والتناسلي لدى الذكر (عنوان المصدر). رسم توضيحي بلا أي تسميات من المصدر ولم نضف عليه تسميات. منظر بطني لضفدع مشرَّح. ذكر فقط.',
        credit: 'DBCLS (تصميم Yukiyo Yamatani حسب صفحة TogoTV)', lic: 'CC BY 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:202107_Anatomy_of_an_African_clawed_frog_male_urinary_and_reproductive_system.svg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/African_clawed_frog' },
      { label: 'صفحة المصدر في TogoTV (DBCLS)', href: 'https://doi.org/10.7875/togopic.2021.079' },
      { label: 'تصنيف ملف كومنز: Xenopus laevis anatomy (CC BY 4.0)', href: 'https://commons.wikimedia.org/wiki/Category:Xenopus_laevis_anatomy' },
    ],
  },
  'Herpestes ichneumon': {
    status: {
      skeleton: S('ok', 'هيكل كامل واحد (نقش بلانفيل الجانبي، بين 1839 و1864) بلا تسميات من المصدر وبلا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: mongooseSkel,
        cap: 'هيكل عظمي كامل لنمس المصري Herpestes ichneumon، منظر جانبي، رسم هنري ماري دوكروتاي دو بلانفيل (Blainville) من كتاب «وصف مصوَّر مقارن لهيكل وأسنان الثدييات الحديثة والأحفورية»، بين 1839 و1864 (وصف الملف: Egyptian mongoose skeleton). الرسم بلا تسميات من المصدر ولم نضف عليه تسميات. رسم واحد فقط.',
        credit: 'H.-M. Ducrotay de Blainville (1839–1864)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Herpestes_ichneumon).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Egyptian_mongoose' },
      { label: 'ملف الصورة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Herpestes_ichneumon).jpg' },
    ],
  },
  'Pan paniscus': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط (نسخة طبق الأصل في متحف) بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: bonoboSkull1,
        cap: 'جمجمة البونوبو Pan paniscus: منظر مائل من الأمام والجانب. الصورة لنسخة طبق الأصل (réplique حسب وصف المصدر) معروضة في متحف أفريقيا (Africa Museum) في تيرفورين، بتاريخ 2019-09-05. الصورة بلا تسميات من المصدر ولم نضف عليها تسميات، والمصدر لا يذكر عمر العينة الأصلية ولا جنسها. جمجمة واحدة فقط.',
        credit: 'Ji-Elle', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Cr%C3%A2ne_de_bonobo-Africa_Museum_(1).jpg',
      },
      {
        img: bonoboSkull2,
        cap: 'جمجمة البونوبو Pan paniscus: منظر أمامي. الصورة لنسخة طبق الأصل (réplique حسب وصف المصدر) معروضة في متحف أفريقيا (Africa Museum) في تيرفورين، بتاريخ 2019-09-05. الصورة بلا تسميات من المصدر ولم نضف عليها تسميات، والمصدر لا يذكر عمر العينة الأصلية ولا جنسها. جمجمة واحدة فقط.',
        credit: 'Ji-Elle', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Cr%C3%A2ne_de_bonobo-Africa_Museum_(2).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Bonobo' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Cr%C3%A2ne_de_bonobo-Africa_Museum_(1).jpg' },
    ],
  },
  'Struthio molybdophanes': {
    status: {
      skeleton: S('partial', 'هيكل عظمي كامل مركّب لعينة واحدة في متحف بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: ostrichSkel,
        cap: 'هيكل عظمي كامل مركّب للنعام الصومالي Struthio molybdophanes في متحف غوتنبرغ للتاريخ الطبيعي (السويد)، منظر جانبي مائل، بتاريخ 2018-02-11. لافتة المتحف المنقولة في وصف الملف تذكر: ذكر مسنّ، مات في غوتنبرغ سنة 1896، وانتشار النوع في الصومال وشرق أفريقيا. وسم ملف المصدر الصورة بأنها معدَّلة (خلفية مموَّهة). الصورة بلا تسميات من المصدر ولم نضف عليها تسميات. هيكل واحد فقط.',
        credit: 'Gunnar Creutz (Achird)', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Struthio_molybdophanes_(skeleton)_at_G%C3%B6teborgs_Naturhistoriska_Museum_2640.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Somali_ostrich' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Struthio_molybdophanes_(skeleton)_at_G%C3%B6teborgs_Naturhistoriska_Museum_2640.jpg' },
    ],
  },
  'Macaca sylvanus': {
    status: {
      skeleton: S('partial', 'رسم قديم للجمجمة (مع الدماغ) بلا تسميات إلا عنوان اللوحة؛ لم نعثر في بحثنا حتى الآن على رسم هيكل كامل موسوم حر الترخيص'),
      internal: S('partial', 'اللوحة القديمة نفسها تظهر الدماغ من الجانب بلا تسميات داخلية؛ لا تغطي بقية الأعضاء ولا تعد تشريحًا داخليًا كاملًا'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: macaqueSkull,
        cap: 'جمجمة (يسار) ودماغ (يمين) قرد المكاك البربري Macaca sylvanus، منظر جانبي، رسم من كتاب بول جيرفيه «التاريخ الطبيعي للثدييات» (1854). عنوان اللوحة في الرسم نفسه: «Crâne du Magot» أي جمجمة المكاك (الماغوت)، و«Cerveau du Magot» أي دماغه، بمقياس 2/5 و1/2 من الحجم. الرسم بلا تسميات أخرى ولم نضف عليه تسميات. دقة الملف منخفضة. جمجمة ودماغ فقط.',
        credit: 'Paul Gervais (1854)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Barbarymaqaqueskull%26brain.png',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Barbary_macaque' },
      { label: 'ملف الصورة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Barbarymaqaqueskull%26brain.png' },
    ],
  },
  'Lupulella mesomelas': {
    status: {
      skeleton: S('partial', 'هيكل عظمي كامل مركّب لعينة واحدة بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImg1,
        cap: 'هيكل عظمي كامل مركّب: ابن آوى أسود الظهر Lupulella mesomelas في «متحف علم العظام» (Museum of Osteology)، منظر جانبي، بتاريخ 2014-05-26. اللافتة الظاهرة في الصورة تحمل الاسم الإنجليزي Black-backed Jackal، ولم نضف أي تسميات للعظام. هيكل واحد فقط.',
        credit: 'Polyoutis', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Black-backed_Jackal_skeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Black-backed_jackal' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Black-backed_Jackal_skeleton.jpg' },
    ],
  },
  'Mungos mungo': {
    status: {
      skeleton: S('partial', 'هيكل عظمي كامل مركّب لعينة واحدة بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImg2,
        cap: 'هيكل عظمي كامل مركّب: النمس المخطط Mungos mungo في «متحف علم العظام» (Museum of Osteology)، منظر جانبي، بتاريخ 2014-05-26. اللافتة الظاهرة في الصورة تحمل الاسم الإنجليزي Banded Mongoose، ولم نضف أي تسميات للعظام. هيكل واحد فقط.',
        credit: 'Polyoutis', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Banded_mongoose_Skeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Banded_mongoose' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Banded_mongoose_Skeleton.jpg' },
    ],
  },
  'Galago senegalensis': {
    status: {
      skeleton: S('partial', 'هيكل عظمي كامل مركّب لعينة واحدة بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImg3,
        cap: 'هيكل عظمي كامل مركّب: بوشبيبي السنغال (غالاغو) Galago senegalensis على غصن، منظر جانبي، من صورة على فليكر نقلها ويكيميديا كومنز (وصف الملف: Galago senegalensis skeleton). لم يذكر المصدر المتحف ولا تاريخ التصوير، ولم نضف أي تسميات للعظام. هيكل واحد فقط.',
        credit: 'Ryan Somma (Flickr)', lic: 'CC BY-SA 2.0',
        src: 'https://commons.wikimedia.org/wiki/File:Galago_senegalensis_skeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Senegal_bushbaby' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 2.0)', href: 'https://commons.wikimedia.org/wiki/File:Galago_senegalensis_skeleton.jpg' },
    ],
  },
  'Trichechus senegalensis': {
    status: {
      skeleton: S('partial', 'هيكل عظمي كامل وجمجمة لعينة واحدة بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImg4,
        cap: 'هيكل عظمي كامل: خروف البحر الأفريقي Trichechus senegalensis، منظر جانبي، بتاريخ 2017-08-18 (وصف الملف بالياباني: هيكل عظمي لعينة من مناتي أفريقي). المصدر لا يذكر المتحف، ولم نضف أي تسميات للعظام. هيكل واحد فقط.',
        credit: 'Daiju Azuma', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Trichechus_senegalensis_full_body_skeletal_specimen.jpg',
      },
      {
        img: anatImg5,
        cap: 'جمجمة: خروف البحر الأفريقي Trichechus senegalensis، منظر جانبي، بتاريخ 2017-08-18 (وصف الملف بالياباني: جمجمة المناتي الأفريقي). الصورة مقصوصة جزئياً عند الحافة اليمنى، ولم نضف أي تسميات للعظام. جمجمة واحدة فقط.',
        credit: 'Daiju Azuma', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Trichechus_senegalensis_skull.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/African_manatee' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Trichechus_senegalensis_full_body_skeletal_specimen.jpg' },
    ],
  },
  'Loxodonta cyclotis': {
    status: {
      skeleton: S('partial', 'جمجمة فقط لعينة واحدة بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImg6,
        cap: 'جمجمة بأنياب قياسية: فيل الغابات الأفريقي Loxodonta cyclotis في متحف أفريقيا الملكي (Musée royal de l’Afrique centrale)، بتاريخ 2012-07-03. وصف الملف: المنشأ كابي (إقليم لويزا، كاساي)، طول الأنياب 2.53 م ووزنها 36 و38 كغ. الصورة بلا تسميات من المصدر ولم نضف عليها تسميات. جمجمة واحدة فقط.',
        credit: 'Ji-Elle', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Cr%C3%A2ne_de_Loxodonta_cyclotis-Mus%C3%A9e_royal_de_l%27Afrique_centrale.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/African_forest_elephant' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Cr%C3%A2ne_de_Loxodonta_cyclotis-Mus%C3%A9e_royal_de_l%27Afrique_centrale.jpg' },
    ],
  },
  'Leptoptilos crumenifer': {
    status: {
      skeleton: S('partial', 'هيكل عظمي مركّب لعينة واحدة بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImg7,
        cap: 'هيكل عظمي مركّب: اللقلق المرابو Leptoptilos crumenifer في متحف التشريح التابع للكلية البيطرية الملكية (Royal Veterinary College) في لندن، بتاريخ 2013-11-20، كما يذكر وصف الملف. الصورة بلا تسميات من المصدر ولم نضف عليها تسميات. هيكل واحد فقط.',
        credit: 'Mrjohncummings', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Marabou_Stork_(Leptoptilos_crumeniferus)_skeleton_at_the_Royal_Veterinary_College_anatomy_museum.JPG',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Marabou_stork' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Marabou_Stork_(Leptoptilos_crumeniferus)_skeleton_at_the_Royal_Veterinary_College_anatomy_museum.JPG' },
    ],
  },
  'Otocyon megalotis': {
    status: {
      skeleton: S('ok', 'هيكل كامل واحد (نقش بلانفيل الجانبي، بين 1839 و1864) بلا تسميات من المصدر وبلا مقياس مرسوم، وجمجمة بلا تسميات'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImgW42x1,
        cap: 'هيكل عظمي كامل: ثعلب الخفافيش (بات إير) Otocyon megalotis، منظر جانبي، رسم هنري ماري دوكروتاي دو بلانفيل (Blainville) من كتاب «وصف مصوَّر مقارن لهيكل وأسنان الثدييات الحديثة والأحفورية»، بين 1839 و1864 (وصف الملف: Bat-eared fox skeleton). الرسم بلا تسميات من المصدر ولم نضف عليه تسميات. رسم واحد فقط.',
        credit: 'H.-M. Ducrotay de Blainville (1839–1864)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Otocyon_megalotis).jpg',
      },
      {
        img: anatImgW42x2,
        cap: 'جمجمة: ثعلب الخفافيش (بات إير) Otocyon megalotis، منظر جانبي أيمن، من المجموعات الطبيعية لمتحف فيسبادن (Museum Wiesbaden)، بتاريخ 2011-03-10. المصدر لا يذكر عمر العينة ولا جنسها، ولم نضف أي تسميات للعظام. جمجمة واحدة فقط.',
        credit: 'Klaus Rassinger und Gerhard Cammerer (Museum Wiesbaden)', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Otocyon_megalotis_01_MWNH.JPG',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Bat-eared_fox' },
      { label: 'ملف الصورة على ويكيميديا كومنز (Public domain)', href: 'https://commons.wikimedia.org/wiki/File:Description_iconographique_compar%C3%A9e_du_squelette_et_du_syst%C3%A8me_dentaire_des_mammif%C3%A8res_r%C3%A9cents_et_fossiles_(Otocyon_megalotis).jpg' },
    ],
  },
  'Cryptoprocta ferox': {
    status: {
      skeleton: S('partial', 'جمجمة فقط لعينة واحدة بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImgW43x1,
        cap: 'جمجمة: الفوسا Cryptoprocta ferox، منظر جانبي، ذكر من جنوب مدغشقر، من مجموعة متحف تولوز للتاريخ الطبيعي (Muséum de Toulouse)، رقم العينة MNHT.OST.47 كما يكتبه المصدر، بتاريخ 2012-06-03. الصورة بلا تسميات من المصدر ولم نضف عليها تسميات. جمجمة واحدة فقط.',
        credit: 'Didier Descouens (Muséum de Toulouse)', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Cryptoprocta_ferox_MHNT.OST.47_Crane_profil.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Fossa_(animal)' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Cryptoprocta_ferox_MHNT.OST.47_Crane_profil.jpg' },
    ],
  },
  'Numida meleagris': {
    status: {
      skeleton: S('partial', 'جمجمتان فقط بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImgW43x2,
        cap: 'جمجمتان: الدجاج الحبشي (الغينيا) Numida meleagris، منظر جانبي، من متحف التشريح البيطري في كلية الطب البيطري بجامعة ساو باولو (MAV FMVZ USP)، بتاريخ 2016-01-08. الصورة تُظهر جمجمتين لعينتين مختلفتين وبجانبهما مقياس 5 سم، بلا تسميات من المصدر ولم نضف عليها تسميات.',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Helmeted_Guineafowl_skulls_%E2%80%9CNumida_meleagris%E2%80%9D_at_MAV_USP.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Helmeted_guineafowl' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Helmeted_Guineafowl_skulls_%E2%80%9CNumida_meleagris%E2%80%9D_at_MAV_USP.jpg' },
    ],
  },
  'Phacochoerus africanus': {
    status: {
      skeleton: S('partial', 'جمجمة فقط بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImgW43x3,
        cap: 'جمجمة: الخنزير الثؤلولي Phacochoerus africanus، منظر جانبي أيمن، من المجموعات الطبيعية لمتحف فيسبادن (Museum Wiesbaden)، بتاريخ 2011-03-10. المصدر لا يذكر عمر العينة ولا جنسها، ولم نضف أي تسميات للعظام. جمجمة واحدة فقط.',
        credit: 'Klaus Rassinger und Gerhard Cammerer (Museum Wiesbaden)', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Phacochoerus_africanus_02_MWNH_714.jpg',
      },
      {
        img: anatImgW43x4,
        cap: 'جمجمة: الخنزير الثؤلولي Phacochoerus africanus، منظر أمامي، من المصدر نفسه (متحف فيسبادن)، بتاريخ 2011-03-10. المصدر لا يذكر عمر العينة ولا جنسها ولا هل هي العينة نفسها في الصورة السابقة، ولم نضف أي تسميات للعظام.',
        credit: 'Klaus Rassinger und Gerhard Cammerer (Museum Wiesbaden)', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Phacochoerus_africanus_01_MWNH_714.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Common_warthog' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Phacochoerus_africanus_02_MWNH_714.jpg' },
    ],
  },
  'Daubentonia madagascariensis': {
    status: {
      skeleton: S('partial', 'هيكل كامل معروض لعينة واحدة بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImgW44x1,
        cap: 'هيكل عظمي: الآي آي Daubentonia madagascariensis، منظر جانبي لهيكل مركّب معروض في المتحف الأمريكي للتاريخ الطبيعي (AMNH) في نيويورك، صُوّر بتاريخ 2024-07-18. الصورة بلا تسميات من المصدر ولم نضف عليها تسميات، والمصدر لا يذكر عمر العينة ولا جنسها. هيكل واحد فقط.',
        credit: 'Crawdad Blues', lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Aye-aye_%28Daubentonia_madagascariensis%29_-_skeleton_%28AMNH%2C_NY%29.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Aye-aye' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC0)', href: 'https://commons.wikimedia.org/wiki/File:Aye-aye_%28Daubentonia_madagascariensis%29_-_skeleton_%28AMNH%2C_NY%29.jpg' },
    ],
  },
  'Sagittarius serpentarius': {
    status: {
      skeleton: S('partial', 'هيكل كامل: صورة متحف ولوحة قديمة، كلاهما بلا تسميات؛ لم نعثر في بحثنا حتى الآن على رسم هيكل موسوم حر الترخيص'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة أثر حرة الترخيص ومؤكدة النوع'),
    },
    figures: [
      {
        img: anatImgW44x2,
        cap: 'هيكل عظمي: طائر الكاتب Sagittarius serpentarius، هيكل معروض في متحف هيسن الإقليمي في دارمشتات بألمانيا (Hessisches Landesmuseum Darmstadt)، صُوّر بتاريخ 2016-10-19. تظهر في أطراف الصورة هياكل أخرى لا علاقة لها بالنوع، والمصدر لا يذكر عمر العينة ولا جنسها. الصورة بلا تسميات ولم نضف عليها تسميات. الهيكل الأوسط فقط.',
        credit: 'Daderot', lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Sagittarius_serpentarius_skeleton_-_Hessisches_Landesmuseum_Darmstadt_-_Darmstadt%2C_Germany_-_DSC00044.jpg',
      },
      {
        img: anatImgW44x3,
        cap: 'رسم هيكل عظمي: طائر الكاتب Sagittarius serpentarius، لوحة قديمة رسمها J. Erxleben ضمن كتاب Osteologia Avium لـ T. C. Eyton (1867)، وتاريخها في صفحة الملف 1869 كما يكتبه المصدر. اللوحة بلا تسميات ولم نضف عليها تسميات. نوع واحد فقط.',
        credit: 'J. Erxleben (من كتاب Eyton)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:SerpentariusSkeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Secretarybird' },
      { label: 'ملف الصورة على ويكيميديا كومنز (CC0)', href: 'https://commons.wikimedia.org/wiki/File:Sagittarius_serpentarius_skeleton_-_Hessisches_Landesmuseum_Darmstadt_-_Darmstadt%2C_Germany_-_DSC00044.jpg' },
    ],
  },
  'Spheniscus demersus': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل مركّب في متحف علم العظام في أوكلاهوما، وبطاقة مطبوعة أمام العينة تحمل اسمها الشائع، وسطرها الثاني بالاسم العلمي غير واضح في الصورة، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: penguinSkeletonOsteology,
        cap: 'هيكل عظمي كامل مركّب للبطريق الأفريقي في متحف علم العظام (Museum of Osteology) في أوكلاهوما، صوّره كريس دودز سنة 2012. وأمام العينة بطاقة مطبوعة تقرأ «African Penguin»، وتحتها سطر أصغر بالحرف اللاتيني هو موضع الاسم العلمي، لكنه ضبابي في الصورة نفسها فلم نقرأه، والاسم العلمي Spheniscus demersus هنا من سجل المتحف المنشور مع الصورة. ويظهر في الهيكل: جمجمة بمنقار طويل معقوف إلى الأسفل، وفقرة رقبة طويلة، وعظم قصّ عريض مسطح، وأرجل قصيرة بأصابع طويلة، وذيل قصير. وفي أعلى الإطار ساقان لعينة أخرى كبيرة في القاعة، وعلى يمينه عينة ثالثة ببطاقة مطبوعة، ولا ننسب أيًّا منهما إلى هذا النوع. ولا مقياس مرسوم في الصورة. والصورة لعينة متحفية محضّرة لا لطائر حي، والأصل 2592 بكسل عرضًا و3888 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Chris Dodds', lic: 'CC BY-SA 2.0',
        src: 'https://commons.wikimedia.org/wiki/File:Spheniscus_demersus_-_skeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الهيكل على ويكيميديا كومنز (CC BY-SA 2.0)', href: 'https://commons.wikimedia.org/wiki/File:Spheniscus_demersus_-_skeleton.jpg' },
    ],
  },
  'Philantomba monticola': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل مركّب في متحف علم العظام في أوكلاهوما، وبطاقة مطبوعة تحمل اسمها الشائع، وسطرها الثاني مقطوع بحد الإطار، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: blueDuikerSkeletonOsteology,
        cap: 'هيكل عظمي كامل مركّب للديكر الأزرق في متحف علم العظام (Museum of Osteology) في أوكلاهوما، صوّره Polyoutis سنة 2014. وأمام العينة بطاقة مطبوعة تقرأ «Blue Duiker» فقط، وسطرها الثاني الذي يحمل الاسم العلمي مقطوع بحدّ الإطار السفلي فلا يظهر، فالاسم العلمي هنا من سجل المتحف المنشور مع الصورة، والاسم في السجل Cephalophus monticola وهو الاسم الذي تحمله هذه البطاقة اليوم Philantomba monticola. ويظهر في الهيكل: جمجمة صغيرة بقرنين قصيرين مستقيمين، وعنق قصير، وقفص صدري عميق، وأرجل خلفية أطول من الأمامية، وحوافر ضيقة. وفي يمين الإطار هيكل أكبر لعينة أخرى بطاقتها المطبوعة تقرأ «Yellow-backed Duiker»، وهي نوع آخر لا ننسبه إلى هذا النوع. ولا مقياس مرسوم في الصورة. والصورة لعينة متحفية محضّرة لا لحيوان حي، والأصل 5184 بكسل عرضًا و3456 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Polyoutis', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Blue_Duiker_skeleton.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الهيكل على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Blue_Duiker_skeleton.jpg' },
    ],
  },
  'Mola mola': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل مركّب في المتحف الطبيعي في فيينا، وبطاقة مطبوعة أمامه تسمّيه بالاسم الشائع الألماني Mondfisch بلا اسم علمي، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: oceanSunfishSkeletonVienna,
        cap: 'هيكل عظمي كامل مركّب لسمكة شمس المحيط في المتحف الطبيعي (Naturhistorisches Museum) في فيينا، صوّره ساندشتاين في ديسمبر 2009. وأمام العينة بطاقة مطبوعة رقمها 19 وعنوانها «Der Mondfisch des Intendanten»، أي «سمكة الشمس التي تخصّ مدير المتحف»، وفي نصّها أن فرانتس شتاينداخنر كان من سنة 1898 مديرًا (Intendant) للمتحف البلاطي الملكي للتاريخ الطبيعي، وأن المتحف يدين له بواحدة من أهم مجموعات الأسماك في العالم، وأن من بين ما دخل في عهده سمكة شمس أُخذت في البحر الأدرياتيكي سنة 1890. والبطاقة تسمّيها بالاسم الشائع الألماني Mondfisch فقط ولا تحمل اسمًا علميًا، والاسم العلمي Mola mola هنا من سجل المتحف المنشور مع الصورة. ويظهر في الهيكل: جسم مضغوط عالٍ، وزعنفة ظهرية مثلثة عالية يقابلها من أسفل زعنفة شرجية مثلثة بالحجم نفسه، وقفص صدري قصير، وجمجمة صغيرة بفم صغير، وزعنفة ذيلية مقطوعة (clavus) بأشعتها العظمية المشعّة في أسفل الصورة. والصورة لعينة متحفية محضّرة لا لسمكة حية، والأصل 3896 بكسل عرضًا و5833 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Sandstein', lic: 'CC BY 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Mola_mola-Skelett,_Naturhistorisches_Museum_Wien.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الهيكل على ويكيميديا كومنز (CC BY 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Mola_mola-Skelett,_Naturhistorisches_Museum_Wien.jpg' },
    ],
  },
  'Chelonia mydas': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي، وفي الإطار مسطرة سنتيمترات ولوحة رقم القيد 3050، ولا بطاقة نوع مطبوعة، والتسمية من سجل متحف أوكلاند'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: greenTurtleSkullAuckland,
        cap: 'جمجمة سلحفاة البحر الخضراء في متحف أوكلاند (Auckland Museum) برقم المجموعة LH3050، صوّرها المتحف نفسه. والجمجمة في منظر جانبي على خلفية بيضاء، وأمامها مسطرة معدنية مطبوعة بالسنتيمترات وعلى حافتها لوحة أرقام كبيرة تقرأ 3050، أي رقم القيد نفسه. والمسطرة في مقدمة الصورة والجمجمة خلفها، فلا نأخذ منها قياسًا. ولا توجد بطاقة نوع مطبوعة في الإطار، فالاسم العلمي هنا من سجل المتحف المنشور مع الصورة. ويظهر في الجمجمة: قحف مستدير كبير، ومحجر عيني واسع، ومنقار قرني بلا أسنان، وفك سفلي صلب، وهو ما يميز السلاحف من غيرها. والصورة لجمجمة محضّرة لا لسلحفاة حية، والأصل 4200 بكسل عرضًا و2810 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Auckland Museum', lic: 'CC BY 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Chelonia_mydas_(AM_LH3050-1).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الجمجمة على ويكيميديا كومنز (CC BY 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Chelonia_mydas_(AM_LH3050-1).jpg' },
    ],
  },
  'Colobus guereza': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في رسمين أسفل لوحة 1835، والتسمية مطبوعة تحت الرسمين «Colobus guereza (Rüppell)»، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: colobusGuerezaSkullRuppell,
        cap: 'رسم لجمجمة الغويرزا المغطّاة في منظرين، أحدهما جانبي مع الفك السفلي والآخر من الخلف، على لوحة لإدوارد روبل من كتابه «Neue Wirbelthiere zu der Fauna von Abyssinien gehörig» أي «الفقاريات الجديدة التي تنتمي إلى حيوانات الحبشة»، سنة 1835. والتسمية مطبوعة تحت الرسمين وتقرأ «Colobus guereza (Rüppell)»، وهي مقروءة عند الدقة الأصلية. ويعلو الرسمين في اللوحة صورة الحيوان كاملًا، وهي ليست هيكلًا ولا تدخل في هذا القسم. واللوحة بلا مقياس مرسوم، والأصل 691 بكسل عرضًا و903 بكسل ارتفاعًا فقط، فالتفصيل يضعف عند التكبير.',
        credit: 'Eduard Rüppell (1835)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Neue_Wirbelthiere_zu_der_Fauna_von_Abyssinien_geh%C3%B6rig_(1835)_Colobus_guereza.png',
      },
    ],
    signs: [],
    refs: [
      { label: 'اللوحة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Neue_Wirbelthiere_zu_der_Fauna_von_Abyssinien_geh%C3%B6rig_(1835)_Colobus_guereza.png' },
    ],
  },
  'Aonyx capensis': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي من تصوير متحف فيسبادن، بلا بطاقة مطبوعة داخل الصورة وبلا مقياس مرسوم، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: clawlessOtterSkullWiesbaden,
        cap: 'جمجمة ثعلب الماء الأفريقي في منظر جانبي، من مجموعة متحف فيسبادن (Museum Wiesbaden) رقم MWNH 322، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف سنة 2011. ولا توجد بطاقة مطبوعة داخل الصورة ولا مقياس مرسوم، فالتسمية هنا من سجل المتحف نفسه لا من كتابة في الإطار. ويظهر فيها: قحف طويل منخفض، وقوس وجني قوي، وأنياب كبيرة، وأضراس عريضة، وفك سفلي متين. والصورة لجمجمة محضّرة لا لحيوان حي، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden (2011)', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Aonyx_capensis_01_MWNH_322.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الجمجمة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Aonyx_capensis_01_MWNH_322.jpg' },
    ],
  },
  'Mandrillus leucophaeus': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي من تصوير متحف فيسبادن، بلا بطاقة مطبوعة داخل الصورة وبلا مقياس مرسوم، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: drillSkullWiesbaden,
        cap: 'جمجمة الدريل في منظر جانبي، من مجموعة متحف فيسبادن (Museum Wiesbaden) برقم MWNH 297، صوّرها كلاوس راسينجر وجيرهارد كاميرر للمتحف. ولا توجد بطاقة مطبوعة داخل الصورة ولا مقياس مرسوم، فالتسمية هنا من سجل المتحف نفسه لا من كتابة في الإطار. ويظهر فيها: قحف مستدير عريض، وحافة عظمية بارزة فوق محجري العينين، وخطم طويل متين، وأنياب علوية وسفلية كبيرة، وفك سفلي قوي، وصفّا أسنان كاملين. والصورة لجمجمة محضّرة لا لحيوان حي، والأصل 4288 بكسل عرضًا و2848 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Klaus Rassinger & Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Mandrillus_leucophaeus_01_MWNH_297.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الجمجمة على ويكيميديا كومنز (CC BY-SA 3.0)', href: 'https://commons.wikimedia.org/wiki/File:Mandrillus_leucophaeus_01_MWNH_297.jpg' },
    ],
  },
  'Gorilla beringei': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر شبه جانبي داخل قاعة متحف جامعة لوڤان، وفي الإطار لوحة رقم العرض 15 ورقم العينة 153 مكتوب على العظم، ولا بطاقة نوع مطبوعة، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: gorillaSkullMuseeL,
        cap: 'جمجمة غوريلا شرقية في منظر شبه جانبي داخل قاعة متحف جامعة لوڤان (Musée L) في لوفان-لا-نوف ببلجيكا. وأمامها لوحة عرض مطبوعة تحمل الرقم 15، وعلى عظم القحف رقم العينة 153 مكتوبًا بالحبر مع ZLY 153. ولا توجد بطاقة نوع مطبوعة في الإطار، فالتسمية هنا من سجل المتحف المنشور مع الصورة، وهو يسمّي العينة غوريلا غراوري (Gorilla beringei graueri): ذكرًا بالغًا وزنه 124.5 كيلوغرامًا، من أوتو في الكونغو البلجيكي؛ وغراوري سلالة من الغوريلا الشرقية لا نوعًا مستقلًا. ويظهر في الجمجمة: عرف سهمي مرتفع في أعلى القحف، وحافة عظمية بارزة فوق المحجرين، ووجه طويل، وأنياب كبيرة، وفك سفلي متين. وخلف الجمجمة وعلى يسارها قطعة متحفية حلزونية كبيرة تبدو قوقعة أمونيت متحجّرة، وليست جزءًا من العينة. ولا مقياس مرسوم في الصورة. والصورة لجمجمة محضّرة لا لغوريلا حية، والأصل 4231 بكسل عرضًا و3051 بكسل ارتفاعًا، وهذه النسخة 1260 بكسل عرضًا، وقصصناها على الجمجمة ولوحة العرض.',
        credit: 'Trougnouf', lic: 'CC BY 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:NIND_MuseeL-skull-C500D_ISO100.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الجمجمة على ويكيميديا كومنز (CC BY 4.0)', href: 'https://commons.wikimedia.org/wiki/File:NIND_MuseeL-skull-C500D_ISO100.jpg' },
    ],
  },
  'Felis nigripes': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في ثلاثة أوجه مع الفك السفلي مرسومًا وحده، من لوحة مطبوعة في وقائع جمعية علم الحيوان بلندن سنة 1907، وعنوانها المطبوع يسمّي النوع، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: blackFootedCatSkullPzsl,
        cap: 'جمجمة القط أسود الأقدام من ثلاثة أوجه: جانبي وعلوي وسفلي، ومعها الفك السفلي مرسومًا وحده في الوسط، وهي «Text-fig. 176» في مقال ر. إ. بوكوك عن بعض القطط الأفريقية، في وقائع جمعية علم الحيوان بلندن (Proceedings of the Zoological Society of London) سنة 1907، صفحة 670. والعنوان المطبوع تحت الأشكال يقرأ: Skull of Felis nigripes — Lateral, dorsal, and ventral views، وهو مقروء عند حجم النشر، فالتسمية هنا من اللوحة المطبوعة نفسها لا من وصف ناقل، والأشكال في الصفحة بلا توقيع رسّام. ولا مقياس مرسوم معها. ويظهر في الجمجمة: قحف مستدير صغير، ومحجران واسعان، وانتفاخان عظميان كبيران أسفل القحف هما جرابا السمع، ويصف النص المطبوع في الصفحة نفسها كِبَرهما، وأنياب قوية بالنسبة إلى حجم الجمجمة. وهذه صورة رسم مطبوع لا صورة فوتوغرافية ولا حيوان حي، والأصل 2063 بكسل عرضًا و3201 بكسل ارتفاعًا، وهذه النسخة 1200 بكسل عرضًا، وقصصناها على الأشكال والعنوان المطبوع.',
        credit: 'R. I. Pocock, Proceedings of the Zoological Society of London (1907)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:PZSL1907Page670.png',
      },
    ],
    signs: [],
    refs: [
      { label: 'صفحة اللوحة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:PZSL1907Page670.png' },
    ],
  },
  'Caretta caretta': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر أمامي على رف عرض في متحف تاريخي، وبطاقة العرض المطبوعة تقرأ Loggerhead Turtle Skull وهي مقروءة عند حجم النشر، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: loggerheadSkullCedarKey,
        cap: 'جمجمة لجأة مكتلة الرأس في منظر أمامي على رف عرض في متحف سيدار كي التاريخي (Cedar Key Historical Museum) في فلوريدا. وأمامها بطاقة مطبوعة تقرأ: Loggerhead Turtle Skull، وتحتها: Donated by Danny Beckham، أي أهداها داني بيكهام، والبطاقة مقروءة عند حجم النشر. والبطاقة تحمل الاسم الشائع بالإنجليزية وحده ولا تحمل الاسم العلمي، فالتسمية هنا من بطاقة المتحف المطبوعة، والاسم العلمي Caretta caretta هو مقابل ذلك الاسم الشائع. ويظهر في الجمجمة: قحف كبير مستدير، ومحجران جانبيان واسعان، وفتحة أنف واسعة في الوسط، ومنقار قرني بلا أسنان، وفك سفلي عريض. والجمجمة على الرف بين معروضات أخرى، ويظهر في أعلى الإطار جزء من معروض إسفنجي ليس جزءًا من العينة. ولا مقياس مرسوم في الصورة، فالحجم النسبي هنا غير مقيس. والصورة لجمجمة محضّرة لا لسلحفاة حية، والأصل 2340 بكسل عرضًا و4160 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا، وقصصناها على الجمجمة وبطاقتها.',
        credit: 'MatthewHoobin', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Loggerhead_turtle_skull_in_Cedar_Key_Historical_Museum_in_Cedar_Key,_Florida,_US,_on_23_January_2021_(01).jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الجمجمة على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Loggerhead_turtle_skull_in_Cedar_Key_Historical_Museum_in_Cedar_Key,_Florida,_US,_on_23_January_2021_(01).jpg' },
    ],
  },
  'Tenrec ecaudatus': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط من ثلاثة أوجه مع الفك السفلي، من لوحة مطبوعة في كتاب دوبسون عن آكلات الحشرات سنة 1883، ولا عنوان مطبوع داخل الصورة ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: taillessTenrecSkullDobson,
        cap: 'جمجمة التنريك عديم الذيل من ثلاثة أوجه: علوي، وجانبي، والفك السفلي وحده أسفلها، من لوحة رقم 8 في كتاب جورج إدوارد دوبسون «A Monograph of the Insectivora, systematic and anatomical»، الجزء الأول، لندن 1883، والرسم لإدوين ويلسون. واللوحة مقصوصة على الأشكال وحدها، فلا عنوان مطبوع داخل الصورة، والتسمية هنا من عنوان اللوحة المنشور كما هو مثبت في سجل الملف، لا من كتابة في الإطار. ولا مقياس مرسوم مع الأشكال. ويظهر في الجمجمة: قحف طويل ضيق، وحرشف قمي بارز، وخطم مدبب، وأنياب طويلة معقوفة إلى الخلف، وصفّ أسنان كامل، وفك سفلي نحيل بقمة عالية. وهذه صورة رسم مطبوع لا صورة فوتوغرافية ولا حيوان حي، والأصل 1787 بكسل عرضًا و1759 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Edwin Wilson (drawing), G. E. Dobson, A Monograph of the Insectivora (1883)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Tenrec_ecaudatus_Dobson_1883.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صفحة اللوحة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Tenrec_ecaudatus_Dobson_1883.jpg' },
    ],
  },
  'Oreochromis niloticus': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل مركّب في متحف غرانت لعلم الحيوان بجامعة لندن، وبطاقة مكتوبة بخط اليد تحمل اسم المتحف ورقم العينة، واسم الجنس فيها محجوب بانعكاس على الزجاج، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: nileTilapiaSkeletonGrant,
        cap: 'هيكل عظمي كامل مركّب لبلطي النيل داخل صندوق زجاجي في متحف غرانت لعلم الحيوان والتشريح المقارن (Grant Museum of Zoology) بجامعة لندن. وأسفل يسار الصندوق بطاقة مكتوبة بخط اليد تقرأ في سطرها الأول اسم المتحف، وفي سطرها الثاني اسم النوع، وفي طرفها رقم العينة V1282؛ والبطاقة صغيرة في الصورة ولا تُقرأ عند حجم النشر، فقرأناها من الملف بالدقة الأصلية، وهناك انعكاس على الزجاج يحجب أول اسم الجنس، والجزء المقروء ينتهي بالكلمة niloticus، فنأخذ اسم الجنس Oreochromis من سجل المتحف. ويظهر في الهيكل: جمجمة صغيرة أمامية، وسلسلة فقرات تمتد إلى الذيل، وأضلاع عصبية شوكية طويلة أعلى العمود وأسفله، وأشعة الزعنفة الذيلية، وزعنفتان بطنيتان أماميتان، وأشعة الزعنفة الشرجية. والصورة لهيكل محضّر في خزانة عرض لا لسمكة حية، وانعكاس المصوّر يظهر على الزجاج، والأصل 5472 بكسل عرضًا و3648 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Daderot', lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Oreochromis_niloticus_skeleton_-_Grant_Museum_of_Zoology_-_DSC00262.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الهيكل على ويكيميديا كومنز (CC0)', href: 'https://commons.wikimedia.org/wiki/File:Oreochromis_niloticus_skeleton_-_Grant_Museum_of_Zoology_-_DSC00262.jpg' },
    ],
  },
  'Colius striatus': {
    status: {
      skeleton: S('partial', 'عظام متناثرة لا هيكل مركّب: جمجمة من ثلاثة أوجه وأجزاء من الهيكل مرقّمة على لوحة مطبوعة سنة 1872، ولا عنوان مطبوع داخل الصورة ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: speckledMousebirdSkeletonIbis,
        cap: 'لوحة تشريحية لطائر الفأر المخطط، وهي عظام متناثرة مرقّمة من 1 إلى 27 لا هيكل مركّب: الجمجمة من ثلاثة أوجه (أعلى اليسار، وأعلى اليمين، ومنظر جانبي)، وقصبة هوائية، وعظم صدر، وفقرات، وعظام أطراف، وأصابع. واللوحة من دورية «The Ibis»، السلسلة الثالثة، المجلد الثاني، سنة 1872، والرسم لفيليبر شارل بيرجو، واللوحة منشورة باسم النويع Colius leucotis وهو نويع من هذا النوع لا نوع مستقل. واللوحة مقصوصة على الأشكال، فلا عنوان مطبوع داخل الصورة، والتسمية هنا من عنوان اللوحة المنشور كما هو مثبت في سجل الملف. ولا مقياس مرسوم مع الأشكال. واللوحة رسم مطبوع لا صورة فوتوغرافية، والأصل 1875 بكسل عرضًا و2794 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا.',
        credit: 'Philibert Charles Berjeau, The Ibis ser. 3 vol. 2 (1872)', lic: 'Public domain',
        src: 'https://commons.wikimedia.org/wiki/File:Colius_striatus_leucotis_skeleton_1872.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صفحة اللوحة على ويكيميديا كومنز (ملكية عامة)', href: 'https://commons.wikimedia.org/wiki/File:Colius_striatus_leucotis_skeleton_1872.jpg' },
    ],
  },
  'Pelecanus onocrotalus': {
    status: {
      skeleton: S('ok', 'هيكل عظمي كامل مركّب في متحف التاريخ الطبيعي بجامعة بيزا، بلا بطاقة مطبوعة داخل الصورة وبلا مقياس مرسوم، والتسمية من سجل المتحف'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: greatWhitePelicanSkeletonPisa,
        cap: 'هيكل عظمي كامل مركّب للبجع الأبيض الكبير واقفًا على قاعدة خشبية سوداء، عينة من متحف التاريخ الطبيعي بجامعة بيزا (Museo di storia naturale dell\'Università di Pisa) برقم AV 7153، وصوّرها ستيفانو بوتسوولي بتكليف من المتحف. ولا توجد بطاقة مطبوعة داخل الصورة ولا مقياس مرسوم، فالتسمية هنا من سجل المتحف المنشور مع الصورة لا من كتابة في الإطار. ويظهر في الهيكل: منقار طويل عريض مستقيم مع فك سفلي رفيع، وسلسلة فقرات رقبة طويلة منحنية إلى الخلف، وقفص صدري مضغوط، وعظم صدر بجرافه الطويل، وعظم عضد قوي، وأطراف خلفية قصيرة بأصابع منتشرة على القاعدة. والصورة لهيكل محضّر معروض لا لطائر حي، والأصل 2832 بكسل عرضًا و4256 بكسل ارتفاعًا، وهذه النسخة 1280 بكسل عرضًا، وقصصناها على الهيكل فحذفنا الفراغ الأسود أعلى الصورة وأسفلها.',
        credit: 'Stefano Puzzuoli, Museo di storia naturale dell\'Università di Pisa', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Pelecanus_onocrotalus_Natural_History_Museum_University_of_Pisa_AV_7153.jpg',
      },
    ],
    signs: [],
    refs: [
      { label: 'صورة الهيكل على ويكيميديا كومنز (CC BY-SA 4.0)', href: 'https://commons.wikimedia.org/wiki/File:Pelecanus_onocrotalus_Natural_History_Museum_University_of_Pisa_AV_7153.jpg' },
    ],
  },
  'Madoqua kirkii': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظرين جانبي وعلوي، من نقشين مطبوعين في كتاب الظباء لسكلاتر وتوماس، وعنوانهما المطبوع يسمّي النوع، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: kirksDikDikSkull1890,
        cap: 'جمجمة ديكديك كيرك في نقشين مطبوعين على ورقة واحدة: الأول منظر جانبي بالجمجمة مع الفك السفلي، والثاني منظر علوي للجمجمة وحدها. والعنوان المطبوع تحت كل نقش يسمّي النوع صراحة: «Skull of Madoqua kirki (side view)» و«Skull of Madoqua kirki (upper view)»، ويشير إلى أن الرسمين مأخوذان من وقائع جمعية علم الحيوان بلندن سنة 1880، الصفحتان 19 و20، وأن الكتاب استعملهما بإذن الجمعية والدكتور غونتر. ويظهر في المنظر الجانبي: قرنان حلقيان مضلعان فوق محجر عظمي واسع، وخط الأسنان في الفك العلوي والسفلي، وفك سفلي كامل مرسوم منفصلًا قليلًا عن الجمجمة، ومنطقة أنفية عظمية ممتدة إلى الأمام. والمنظر العلوي يُري العظم الأنفي الضيق الطويل والقرنين من أعلى. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار، والاسم القديم في المصدر Madoqua kirki بحرف i واحد. والمصدر نسخة مصوّرة من كتاب الظباء المجلد الثاني في أرشيف الإنترنت.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 2 (after P. Z. S. 1880, figs. 29 a, 29 b)', lic: 'Public domain',
        src: 'https://archive.org/details/bookofantelopes22scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'كتاب الظباء، المجلد الثاني، ص 85 (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes22scla' },
    ],
  },
  'Tragelaphus scriptus': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي، من نقش مطبوع في كتاب الظباء المجلد الرابع، وعنوانه المطبوع يسمّي الشكل الذي نُقش عنه، ولا مقياس مرسوم؛ والشرح يبيّن التصنيف الذي تتبعه البطاقة وموضع العينة في التصنيف المنفصل'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: bushbuckSkull1894,
        cap: 'جمجمة ذكر بقرنيه من منظر جانبي، بلا فك سفلي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الرابع، ص 126. والعنوان المطبوع تحت النقش يسمّي الشكل المنقوش: «Skull and horns of Cumming\'s Bushbuck. (Brit. Mus.)»، أي أن العينة من المتحف البريطاني. ويسمّي الكتاب هذا الشكل Tragelaphus roualeyni نسبة إلى جامنج، ويعرضه بوصفه ديكر الأدغال في شرق أفريقيا. وهنا مسألة تصنيف تُقال صراحة: قاعدة بيانات الثدييات (Mammal Diversity Database) تفصل ديكر الأدغال الجنوبي Tragelaphus sylvaticus عن الشمالي Tragelaphus scriptus، وتضع roualeyni تحت الجنوبي؛ فيما خلصت دراسة تكاملية في Zoological Journal of the Linnean Society سنة 2023 (بَيرد وزملاؤه، ونُشرت في عدد فبراير 2024) إلى أن الأمر نوع واحد هو Tragelaphus scriptus. وهذه البطاقة تتبع تصنيف النوع الواحد كما في عنوانها، وتذكر التصنيفين معًا بدل أن تختار أحدهما بصمت. وأثر ذلك أن العينة المنقوشة، وهي من شرق أفريقيا ومن المتحف البريطاني، تقع في التصنيف المنفصل ضمن ديكر الأدغال الجنوبي T. sylvaticus، فهي ليست صورة لديكر الأدغال الشمالي T. scriptus في ذلك التصنيف. ويظهر في النقش: قرن طويل حلقي الانحناء إلى الخلف، ومحجر عظمي واسع، وخط الأسنان في الفك العلوي، ودرزات عظم الوجنة. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 4, p. 126, fig. 100', lic: 'Public domain',
        src: 'https://archive.org/details/bookofantelopes418942scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'كتاب الظباء، المجلد الرابع، ص 126 (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes418942scla' },
      { label: 'Mammal Diversity Database: ديكر الأدغال الجنوبي Tragelaphus sylvaticus', href: 'https://www.mammaldiversity.org/taxon/1006284/' },
      { label: 'Baird وآخرون 2023، Zoological Journal of the Linnean Society: نوع واحد لديكر الأدغال', href: 'https://academic.oup.com/zoolinnean/article/200/2/532/7281963' },
    ],
  },
  'Sylvicapra grimmia': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي، من نقش مطبوع في كتاب الظباء المجلد الأول، وعنوانه المطبوع يسمّي النوع باسمه القديم، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: commonDuikerSkull1894,
        cap: 'جمجمة بقرنيها وفكها السفلي من منظر جانبي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الأول، ص 207. والعنوان المطبوع تحت النقش يسمّي النوع: «Skull of Cephalophus grimmi. (P. Z. S. 1871, p. 591.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1871، ص 591، والاسم في المصدر Cephalophus grimmi. وهذا الاسم القديم هو الدويكر الشائع نفسه الذي تحمل هذه البطاقة اسمه الحديث Sylvicapra grimmia، فالتسمية القديمة لا تعني نوعًا آخر، ولا يُصحَّح عنوان النقش بصمت. ويظهر فيه: قرنان شبه مستقيمين مضلعان، ومحجر عظمي كبير، وشق تحت المحجر ممتد على جانب الوجه، وخط الأسنان كاملًا في الفك العلوي والسفلي، وفك سفلي مرسوم مع الجمجمة لا منفصلًا عنها. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 1, p. 207, fig. 22 (after P. Z. S. 1871, p. 591)', lic: 'Public domain',
        src: 'https://archive.org/details/bookofantelopes21scla',
      },
      {
        img: crownedDuikerSkull1894,
        cap: 'جمجمة بفكها السفلي من منظر جانبي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الأول، ص 196، والشكل المطبوع فوقه رقمه «Fig. 21». والعنوان المطبوع تحت النقش: «Skull of Cephalophus coronatus. (P. Z. S. 1871, p. 599.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1871، ص 599. وهذا الشكل يخص ما يسميه الكتاب الديكر المتوَّج (Crowned Duiker)، وقد أنشأه غراي سنة 1842 باسم Cephalophora coronata على عينات من غامبيا جمعها ويتفيلد جامع اللورد ديربي. والجمجمة في النقش لعينة صغيرة السن، ويقول نص الكتاب في الصفحة نفسها إن قرون البالغين وجماجمهم وأسنانهم لم تكن معروفة بعد، ويصف النوع بأنه غامض ويطلب عينات بالغة. ومكانته اليوم موضع خلاف: منظومة ITIS تحمل Sylvicapra coronata نوعًا قائمًا بذاته، بينما يسجّل سجل التسميات Cephalophora coronata على أنها Sylvicapra grimmia coronata، أي نويع من الديكر الشائع، وقاعدة بيانات الثدييات لا تسرد هذا الاسم أصلًا، ولا يقيّم الاتحاد الدولي لهذا الحيوان تقييمًا مستقلًا بل يقيّم Sylvicapra grimmia وحده. ولذلك لا نجعل لهذه الصورة حالة حفظ خاصة بها؛ وأقرب تقييم رسمي هو تقييم الديكر الشائع، لأن أكثر المراجع تضع هذا الحيوان داخل نوع الديكر الشائع لا نوعًا مستقلًا. ويظهر في النقش: قرنان قصيران، ومحجر عظمي كبير، وخط الأسنان في الفك العلوي والسفلي، وفك سفلي مرسوم مع الجمجمة. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 1, p. 196, fig. 21 (after P. Z. S. 1871, p. 599)', lic: 'Public domain',
        src: 'https://archive.org/details/bookofantelopes21scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'كتاب الظباء، المجلد الأول، ص 207 (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes21scla' },
      { label: 'كتاب الظباء، المجلد الأول، ص 196: الديكر المتوَّج (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes21scla' },
      { label: 'ITIS: Sylvicapra coronata (TSN 1277409)', href: 'https://itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=1277409' },
    ],
  },
  'Cephalophorus nigrifrons': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي، من نقش مطبوع في كتاب الظباء المجلد الأول، وعنوانه المطبوع يسمّي النوع باسمه القديم، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: blackFrontedDuikerSkull1894,
        cap: 'جمجمة بفكها السفلي وقرنيها من منظر جانبي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الأول، ص 150. والعنوان المطبوع تحت النقش يسمّي النوع: «Skull of Cephalophus nigrifrons. (P. Z. S. 1871, p. 598.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1871، ص 598، والاسم في المصدر Cephalophus nigrifrons. والاسم الحديث للحيوان نفسه Cephalophorus nigrifrons كما في عنوان هذه البطاقة، فالنقش يخص هذا النوع وليس نوعًا آخر، ولا يُصحَّح عنوان النقش بصمت. ويظهر فيه: قرنان قصيران مستقيمان تقريبًا، ومحجر عظمي كبير، وخط الأسنان في الفك العلوي والسفلي، وفك سفلي مرسوم مع الجمجمة. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 1, p. 150, fig. 18 (after P. Z. S. 1871, p. 598)', lic: 'Public domain',
        src: 'https://archive.org/details/bookofantelopes21scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'كتاب الظباء، المجلد الأول، ص 150 (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes21scla' },
      { label: 'Mammal Diversity Database: Cephalophorus nigrifrons', href: 'https://www.mammaldiversity.org/taxon/1006222/' },
    ],
  },
  'Cephalophorus rufilatus': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي، من نقش مطبوع في كتاب الظباء المجلد الأول، وعنوانه المطبوع يسمّي النوع باسمه القديم ويصف العينة بأنها صغيرة السن، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: redFlankedDuikerSkull1894,
        cap: 'جمجمة بفكها السفلي من منظر جانبي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الأول، ص 169، والشكل المطبوع فوقه رقمه «Fig. 19». والعنوان المطبوع تحت النقش يسمّي النوع: «Skull of Cephalophus rufilatus, jr. (P. Z. S. 1871, p. 597.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1871، ص 597، والاسم في المصدر Cephalophus rufilatus. والحرفان «jr.» في العنوان يعنيان أن العينة صغيرة السن، فالجمجمة ليست لحيوان بالغ، وهذا ما يقوله العنوان المطبوع نفسه ولا نضيف إليه. والاسم الحديث للحيوان نفسه Cephalophorus rufilatus كما في عنوان هذه البطاقة، وتقييم الاتحاد الدولي يستخدم Cephalophus rufilatus، فالنقش يخص هذا النوع وليس نوعًا آخر، ولا يُصحَّح عنوان النقش بصمت. ويظهر فيه: جمجمة بلا قرون ظاهرة، ومحجر عظمي كبير، وخط الأسنان في الفك العلوي والسفلي، وفك سفلي مرسوم مع الجمجمة. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 1, p. 169, fig. 19 (after P. Z. S. 1871, p. 597)',
        lic: 'Public domain',
        src: 'https://archive.org/details/bookofantelopes21scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'كتاب الظباء، المجلد الأول، ص 169 (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes21scla' },
      { label: 'Mammal Diversity Database: Cephalophorus rufilatus', href: 'https://www.mammaldiversity.org/taxon/1006224/' },
      { label: 'IUCN Red List 2016: Cephalophus rufilatus', href: 'https://www.iucnredlist.org/species/4149/50183959' },
    ],
  },
  'Philantomba maxwellii': {
    status: {
      skeleton: S('partial', 'الجمجمة فقط في منظر جانبي، من نقش مطبوع في كتاب الظباء المجلد الأول، وعنوانه المطبوع يسمّي النوع باسمه القديم، ولا مقياس مرسوم'),
      internal: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح داخلي موسومة حرة الترخيص ومؤكدة النوع'),
      external: S('pending', 'لم نعثر في بحثنا حتى الآن على صورة تشريح خارجي موسومة حرة الترخيص'),
      tracks: S('pending', 'لم نقرأ وصفًا منشورًا موثوقًا لأثره، فلا ننسب إليه أثرًا في هذه النسخة'),
    },
    figures: [
      {
        img: maxwellsDuikerSkull1894,
        cap: 'جمجمة بقرنيها وفكها السفلي من منظر جانبي، في نقش مطبوع في كتاب الظباء لسكلاتر وتوماس، المجلد الأول، ص 182، والشكل المطبوع فوقه رقمه «Fig. 20». والعنوان المطبوع تحت النقش يسمّي النوع: «Skull of Cephalophus maxwelli. (P. Z. S. 1871, p. 600.)»، أي أن الرسم مأخوذ من وقائع جمعية علم الحيوان بلندن سنة 1871، ص 600، والاسم في المصدر Cephalophus maxwelli. والاسم الحديث للحيوان نفسه Philantomba maxwellii كما في عنوان هذه البطاقة وكما في تقييم الاتحاد الدولي، فالنوع نُقل إلى جنس Philantomba وبعض المؤلفين يبقيه في Cephalophus، والنقش يخص هذا النوع وليس نوعًا آخر، ولا يُصحَّح عنوان النقش بصمت. ويظهر فيه: قرنان مضلعان في الأعلى، ومحجر عظمي كبير، وخط الأسنان في الفك العلوي والسفلي، وفك سفلي مرسوم مع الجمجمة. والرسم نقش حبري لا صورة فوتوغرافية، ولا مقياس مرسوم في الإطار.',
        credit: 'Sclater & Thomas, The Book of Antelopes, vol. 1, p. 182, fig. 20 (after P. Z. S. 1871, p. 600)',
        lic: 'Public domain',
        src: 'https://archive.org/details/bookofantelopes21scla',
      },
    ],
    signs: [],
    refs: [
      { label: 'كتاب الظباء، المجلد الأول، ص 182 (أرشيف الإنترنت، ملكية عامة)', href: 'https://archive.org/details/bookofantelopes21scla' },
      { label: 'IUCN Red List 2016: Philantomba maxwellii', href: 'https://www.iucnredlist.org/species/4142/50182944' },
      { label: 'Animal Diversity Web: Philantomba maxwellii', href: 'https://animaldiversity.org/accounts/Philantomba_maxwellii/' },
    ],
  },
};

const STATE_TEXT: Record<AnatState, string> = { ok: 'متاح', partial: 'جزئي', pending: 'قيد الإضافة' };

export function AnatomySection({ a }: { a: Animal }) {
  const anat = anatomy[a.lat];
  if (!anat) return null;
  const st = anat.status;
  const rows: [string, AnatStatusItem][] = [
    ['الهيكل العظمي', st.skeleton],
    ['التشريح الداخلي', st.internal],
    ['التشريح الخارجي', st.external],
    ['صورة الأثر', st.tracks],
  ];
  return (
    <section className="anat-sec" aria-label="الهيكل والتشريح والآثار">
      <h4>الهيكل العظمي والتشريح والآثار</h4>
      <ul className="anat-status" aria-label="حالة تغطية هذا القسم">
        {rows.map(([label, item], i) => (
          <li key={i} data-state={item.state}>
            <span className="anat-chip" data-state={item.state}>{STATE_TEXT[item.state]}</span>{' '}
            <b>{label}:</b> {item.note}
          </li>
        ))}
      </ul>
      {anat.figures.map((f, i) => (
        <figure key={i} className="anat-fig">
          <div className="anat-imgwrap">
            <a href={f.img} target="_blank" rel="noopener noreferrer" aria-label="فتح الصورة بالحجم الكامل"><img src={f.img} alt={f.cap} loading="lazy" /></a>
            {f.labels?.some((l) => l.tx !== undefined && l.ty !== undefined) && (
              <svg className="anat-leaders" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {f.labels.filter((l) => l.tx !== undefined && l.ty !== undefined).map((l, j) => (
                  <g key={j}>
                    <line x1={l.x} y1={l.y} x2={l.tx} y2={l.ty} vectorEffect="non-scaling-stroke" />
                    <circle cx={l.tx} cy={l.ty} r={0.45} />
                  </g>
                ))}
              </svg>
            )}
            {f.labels?.map((l, j) => l.x < 0 ? null : (
              <span key={j} className="anat-dot" style={{ left: l.x + '%', top: l.y + '%' }} aria-hidden="true">
                {j + 1}
              </span>
            ))}
          </div>
          {f.labels && f.labels.length > 0 && (
            <ol className="anat-legend" style={f.labels.every((l) => l.x < 0) ? { listStyle: 'none', paddingInlineStart: 0, columns: 1 } : undefined} aria-label="دليل النقاط المرقمة على الصورة">
              {f.labels.map((l, j) => (
                <li key={j}><bdi dir="ltr">{l.la}</bdi> — {l.ar}</li>
              ))}
            </ol>
          )}
          <figcaption>{f.cap} <span className="anat-credit">{f.credit} · {f.lic} · <a className="kit-link" href={f.src} target="_blank" rel="noopener noreferrer">المصدر</a> · <a className="kit-link" href={f.img} target="_blank" rel="noopener noreferrer">فتح الصورة بالحجم الكامل</a></span></figcaption>
        </figure>
      ))}
      <div className="anat-signs">
        <h5>العلامات والآثار في البرية</h5>
        <ul>{anat.signs.map((s, i) => <li key={i}>{s}</li>)}</ul>
      </div>
      {anat.refs && anat.refs.length > 0 && (
        <div className="anat-refs">
          <h5>المراجع والمصادر</h5>
          <ul>{anat.refs.map((r, i) => <li key={i}><a className="kit-link" href={r.href} target="_blank" rel="noopener noreferrer">{r.label}</a></li>)}</ul>
        </div>
      )}
    </section>
  );
}

export function AnatomyCoverage() {
  const entries = Object.entries(anatomy);
  const ok = entries.filter(([, v]) => v.status.skeleton.state === 'ok');
  const part = entries.filter(([, v]) => v.status.skeleton.state === 'partial');
  const pend = entries.filter(([, v]) => v.status.skeleton.state === 'pending');
  return (
    <div className="anat-cov" style={{ border: '1px solid #c9b98f', borderRadius: 10, padding: '14px 16px', margin: '0 0 18px', background: '#fbf8ef', color: '#1b241c' }}>
      <h3 style={{ marginTop: 0, color: '#1b241c' }}>تغطية صور الهيكل العظمي في هذا القسم</h3>
      <p>
        <b>{entries.length}</b> مدخلًا في قسم الهيكل والتشريح: <b>{ok.length}</b> بهيكل عظمي كامل، و<b>{part.length}</b> بلوحة جمجمة أو جزء من الهيكل فقط، و<b>{pend.length}</b> بلا صورة عظمية حتى الآن. والعدد مدخلات لا أنواع، والبطاقة الواحدة قد تحمل أكثر من صورة.
      </p>
      <ul>
        <li><b>هيكل عظمي كامل:</b> الأسد، والنمر، والفهد الصياد، والضبع المخطط، وثعلب الخفافيش، والنمس المصري، وفيل السافانا، ووحيد القرن الأبيض، ووحيد القرن الأسود، والجاموس الأفريقي، وفرس النهر، والحمار الوحشي السهلي، والنيص المتوج، والليمور ذو الذيل الحلقي، وتمساح النيل، والنعام الشائع، والزرافة، والثيتل، وغزال الدوركاس، وأفعى الغابون، والأطوم، والرباح الشاسما، والحرباء الشائعة، والنسر البهلواني.</li>
        <li><b>جمجمة أو جزء من الهيكل فقط:</b> بقية اللواحم، والظباء والقرنيات، والرئيسيات عدا الليمور (ومنها البابون الزيتوني، بجمجمتين من متحف التاريخ الطبيعي بلندن)، والثدييات الصغيرة (الجرذان والجرذ الخلد العاري)، والثأر، والوبر الصخري، وأكل النمل، وعجل البحر الأفريقي، والسمكة المجوفة (السيلاكانث)، والأصلة الأفريقية، والضفدع المخلبي، وفيل الغابة، وحمار وحشي غريفي، والطيور عدا النعام الشائع.</li>
        <li><b>بلا صورة عظمية:</b> لا شيء الآن؛ كل مدخل في هذا القسم يحمل صورة عظمية واحدة على الأقل.</li>
      </ul>
      <p>
        لا تُستعار لوحة نوع قريب: حيث لم يوجد إلا نوع آخر من الجنس نفسه، بقيت البطاقة بلا صورة. وكل صورة هنا مذكور معها المؤلف والترخيص ورابط المصدر، وفي سطر الحالة أعلى كل قسم هل تحمل اللوحة تسميات مطبوعة وهل عليها مقياس مرسوم.
      </p>
      <p style={{ marginBottom: 0 }}>
        العددان محسوبان من بيانات هذه النسخة، وقوائم المجموعات مكتوبة بيدي وتُحدَّث مع كل دفعة.
      </p>
    </div>
  );
}
