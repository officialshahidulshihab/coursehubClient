import React from 'react';

const CourseInfo = ({ icon, label, value }) => {
    return (
        <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 text-sm text-[#64748B]">
        <span className="text-[#64748B]">{icon}</span>
        <span>{label}</span>
      </div>

      <span className="text-right text-sm font-medium text-[#0F172A]">
        {value}
      </span>
    </div>
    );
};

export default CourseInfo;