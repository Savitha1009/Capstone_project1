
import React from "react";

function StatusBadge({ status }) {
    const getClassName = () => {
        if (status === "Reported") return "status-reported";
        if (status === "In Progress") return "status-progress";
        if (status === "Collected") return "status-collected";
        return "status-default";
    };

    return (
        <span className={`status-badge ${getClassName()}`}>
            {status || "Reported"}
        </span>
    );
}

export default StatusBadge;
