import '../Styles/speaker.css';
import type { speakerProps } from '../Types/type';
export function Speaker({ id, name, role, company, session }: speakerProps) {
  return (
    
      <div id={String(id)} className="speaker-card">
        <span>
          {name
            .split(' ')
            .map((word) => word[0])
            .join('')}
        </span>
        <div className="speaker-info">
          <h3>{name}</h3>
          <p className="speaker-role">
            {role} • {company}
          </p>
          <p className="speaker-session">{session}</p>
        </div>
      </div>
    
  );
}
