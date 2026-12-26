import React, { useState } from 'react';
import type { Stop } from '../../data/story';
import { useLanguage } from '../../lib/i18n';
import { finish } from '../../lib/progress';
import { play } from '../../lib/sound';
import { Sfx } from '../art';
import { GAMES } from './games';

/** One puzzle and its answer. `bare` leaves out the title and the link to the numbers below. */
const PlayPanel: React.FC<{ stop: Stop; bare?: boolean }> = ({ stop, bare }) => {
  const { t } = useLanguage();
  const [round, setRound] = useState({ key: 0, solved: false });
  const [won, setWon] = useState(false);
  const [status, setStatus] = useState('');
  const Game = GAMES[stop.id];
  const win = () => {
    if (!won) play('done');
    setWon(true);
    setStatus(t(stop.game.win));
    finish(stop.id);
  };
  const restart = (solved: boolean) => {
    setRound({ key: round.key + 1, solved });
    setWon(solved);
    setStatus(solved ? t(stop.game.win) : '');
    if (solved) finish(stop.id);
  };
  const board = (
      <div className={`board ${won ? 'won' : ''}`}>
        <Game key={round.key} solved={round.solved} win={win} say={setStatus} />
        {won && <Sfx className="won-sfx">تمام!</Sfx>}
        <div className="board-bar">
          <p role="status">{status || t('Your move.')}</p>
          {won ? <>{!bare && <a href="#proof" className="btn next-step">{t('See what changed')}</a>}<button type="button" className="btn" onClick={() => restart(false)}>{t('Play again')}</button></>
            : <button type="button" className="btn" onClick={() => restart(true)}>{t('Show me the answer')}</button>}
        </div>
      </div>
  );
  if (bare) return board;
  return (
    <div className="puzzle">
      <div className="ask-side">
        <h2>{t(stop.game.title)}</h2>
        <p className="lead">{t(stop.game.goal)}</p>
      </div>
      {board}
    </div>
  );
};

export default PlayPanel;
