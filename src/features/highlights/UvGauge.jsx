import { uvStatus } from "../../utils/uvStatus";
import "./Highlights.css";

function UvGauge( {uvValue, uvLabel} ) {
    return(
          <div className="uv-content">
            <svg 
                viewBox="0 0 180 105" 
                className="uv-gauge" 
                role="meter" 
                aria-label={`UV index ${uvLabel} out of 10`} 
                aria-valuemin="0" 
                aria-valuemax="11" 
                aria-valuenow={uvValue ?? 0} 
            >
            <path 
                d="M16 91 A74 74 0 0 1 164 91" 
                fill="none" 
                stroke="var(--color-uv-track)" 
                strokeWidth="7" 
                strokeLinecap="round" 
                pathLength="10" 
            />
            <path 
                d="M16 91 A74 74 0 0 1 164 91" 
                fill="none" 
                stroke="var(--color-accent-cyan)" 
                strokeWidth="7" 
                strokeLinecap="round" 
                pathLength="10" 
                strokeDasharray={`${uvValue} 10`}
            />
            
            </svg>
            <div className="uv-value"><strong>{uvLabel}</strong><span>{uvStatus(uvValue)}</span></div>
            <p className="uv-label">{`UV index ${uvLabel} out of 11`}</p>
          </div>
    );
}

export default UvGauge;