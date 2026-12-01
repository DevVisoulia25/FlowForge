import React from 'react';
import { Check, CircleDot, UserCheck } from 'lucide-react';

const StageStepper = ({ stages = [], orderHistory = [], currentStageId }) => {
  const currentIdStr = String(currentStageId?._id || currentStageId || '');

  return (
    <div className="w-full py-4">
      <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-2">
        {stages.map((stage, idx) => {
          const stageIdStr = String(stage._id);

          // Find matching history item safely
          const historyItem = orderHistory.find(
            (h) => String(h.stageId?._id || h.stageId || '') === stageIdStr
          );

          const isCurrent = stageIdStr === currentIdStr;
          const isCompleted = Boolean(historyItem?.completedAt);

          return (
            <div
              key={stage._id}
              className="flex-1 flex flex-col md:items-center relative z-10 w-full"
            >
              {/* Connector line for horizontal view */}
              {idx < stages.length - 1 && (
                <div className="hidden md:block absolute top-5 left-1/2 w-full h-0.5 bg-subtle -z-10">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isCompleted ? 'bg-success' : 'bg-transparent'
                    }`}
                  ></div>
                </div>
              )}

              {/* Icon Circle */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  isCompleted
                    ? 'bg-success/20 border-success text-success-ink shadow-lg shadow-success/20'
                    : isCurrent
                    ? 'bg-brand border-brand text-white animate-pulse shadow-lg shadow-brand/30'
                    : 'bg-surface border-line text-muted'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : isCurrent ? (
                  <CircleDot className="w-5 h-5" />
                ) : (
                  <span className="text-xs font-bold">{idx + 1}</span>
                )}
              </div>

              {/* Stage Text Details */}
              <div className="mt-2 md:text-center">
                <p
                  className={`text-xs font-bold ${
                    isCurrent ? 'text-brand' : isCompleted ? 'text-success-ink' : 'text-muted'
                  }`}
                >
                  {stage.name}
                </p>
                <p className="text-[10px] text-muted font-medium">
                  {stage.departmentId?.name || 'Department'}
                </p>

                {historyItem?.completedAt && (
                  <div className="mt-1 text-[10px] text-muted flex items-center md:justify-center space-x-1">
                    <UserCheck className="w-3 h-3 text-success-ink" />
                    <span>{historyItem.completedByName || 'Dept User'}</span>
                  </div>
                )}

                {historyItem?.completedAt && (
                  <p className="text-[9px] text-muted mt-0.5">
                    {new Date(historyItem.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StageStepper;
