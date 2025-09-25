import RobotImage from '../assets/bot.png';
import UserImage from '../assets/user.png';

export function ChatMessage({ message, sender }) {

        return (
          <div className={sender==='user'?'chat-user':'chat-bot'}>
            <div>
            {sender === 'robot' && (
              <img src={RobotImage} width="50" />
            )}
            </div>
            <div className="message">
              {message}
            </div>
            <div>
            {sender === 'user' && (
              <img src={UserImage} width="50" />
            )}
            </div>
          </div>
        );
      }