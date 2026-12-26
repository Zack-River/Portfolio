import { PackGame, PictureGame, LoadGame, QueueGame, ContrastGame, WordsGame } from './pageGames';
import { RangeGame, IndexGame, ShareGame, FrameGame } from './serverGames';
import { PowerGame, GuardGame, BugGame } from './trustGames';
import type { Game } from './kit';

export const GAMES: Record<string, Game> = {
  'ahmed-hakim': PackGame, 'dr-sara-ragab': PictureGame, 'hotel-pro': LoadGame, 'khaled-nasser': QueueGame, 'luxe-dental': ContrastGame, 'mostafa-nawareg': WordsGame,
  streamflow: RangeGame, ding: IndexGame, smartq: ShareGame, abjad: FrameGame,
  omnipos: PowerGame, karbala: GuardGame, 'beeplayer-qa': BugGame,
};
