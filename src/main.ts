import '@fontsource/vt323/400.css';
import '@fontsource/chakra-petch/500.css';
import '@fontsource/chakra-petch/700.css';
import '@fontsource/ibm-plex-sans-thai/400.css';
import '@fontsource/ibm-plex-sans-thai/600.css';
import './styles/base.css';
import './styles/hub.css';
import './styles/player.css';
import './styles/desk.css';

import { mountPlayer } from './engine/player';
import { findGame } from './games';
import { mountBrief } from './hub/brief';
import { mountShelf } from './hub/shelf';
import { gt, onLang } from './i18n';
import { prefs } from './prefs';

// Routes: #/  ·  #/tape/<id>  ·  #/play/<id>  ·  #/play/<id>/new
const root = document.getElementById('app')!;
let unmount: (() => void) | null = null;

function route() {
  unmount?.();
  unmount = null;
  const [, page, id, flag] = location.hash.split('/');
  const game = id ? findGame(id) : undefined;

  if (page === 'play' && game) {
    if (flag === 'new') history.replaceState(null, '', `#/play/${game.id}`);
    document.title = `${gt(game, game.title)} · Dead Air Tapes`;
    document.body.dataset.page = 'play';
    unmount = mountPlayer(root, game, flag === 'new');
  } else if (page === 'tape' && id) {
    document.title = game ? `${gt(game, game.title)} · Dead Air Tapes` : 'Dead Air Tapes';
    document.body.dataset.page = 'brief';
    mountBrief(root, id);
  } else {
    document.title = 'Dead Air Tapes';
    document.body.dataset.page = 'shelf';
    mountShelf(root);
  }
  window.scrollTo(0, 0);
}

document.documentElement.lang = prefs.lang;
window.addEventListener('hashchange', route);
onLang(route);
route();
