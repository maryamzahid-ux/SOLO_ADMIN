import React from 'react';

const DebugPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-10">
      <div className="card p-10 max-w-lg w-full text-center">
        <h1 className="text-3xl font-black text-gray-900 mb-4">Debug Mode</h1>
        <p className="text-gray-500 mb-8 font-medium">If you can see this, React is rendering correctly but something in the layout/pages is breaking.</p>
        <div className="space-y-4">
           <button onClick={() => window.location.reload()} className="w-full btn-primary">Reload Page</button>
           <button onClick={() => window.history.back()} className="w-full btn-secondary">Go Back</button>
        </div>
      </div>
    </div>
  );
};

export default DebugPage;
