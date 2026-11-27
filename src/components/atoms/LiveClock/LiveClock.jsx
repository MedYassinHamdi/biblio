import { useEffect, useState } from 'react';
import { liveClockDefaults } from './LiveClock.defaults';
import './LiveClock.css';

export default function LiveClock (props){
    const {showSeconds,customClassName, ...rest} = {
        ...liveClockDefaults,
        ...props
    };

    // The current date, updated every second
    const [now, setNow] = useState(new Date());

    // LIFECYCLE: runs once after the first render (mount)
    useEffect(() => {
        console.log('[LiveClock] mounted: start the timer');
        const timerId = setInterval(() => setNow(new Date()), 1000);

        // Cleanup: runs when the component leaves the page (unmount).
        // Without it, the timer would keep running forever.
        return () => {
            console.log('[LiveClock] unmounted: stop the timer');
            clearInterval(timerId);
        };
    }, []); // [] = only on mount / unmount

    const date = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    const time = now.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        second: showSeconds ? '2-digit' : undefined,
    });

    return (
        <time {...rest} dateTime={now.toISOString()} className={`atomic-clock ${customClassName}`}>
            <span className="atomic-clock__date">{date}</span>
            <span className="atomic-clock__time">{time}</span>
        </time>
    );
}
