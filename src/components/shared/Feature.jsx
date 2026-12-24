import { FiCheck } from 'react-icons/fi';

const Feature = ({text}) => {
    return (
        <div className="flex items-center gap-3">
      <FiCheck className="text-[#93C5FD]" />

      <span className="text-sm text-[#E2E8F0]">
        {text}
      </span>
    </div>
    );
};

export default Feature;