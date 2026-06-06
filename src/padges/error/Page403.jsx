


import { Link } from "react-router";
import LottieAnimation from "../../componant/feedback/lottieFile/LottieAnimation";

const ErrorPage403 = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen w-full px-4 overflow-hidden bg-gray-50">
      
      {/* تأكد أن لديك ملف json يعبر عن القفل أو الحماية */}
      <LottieAnimation type="error" lottieWidth="400px" />

      <div className="text-center mt-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">403</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Access Forbidden
        </h2>
        <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
          Sorry, but you don't have the necessary permissions to view this page. 
          If you believe this is an error, please reach out to support.
        </p>
      </div>

      <div className="mt-8 flex gap-4">
        <button 
          onClick={() => window.history.back()}
          className="px-6 py-2 border-2 border-gray-800 text-gray-800 font-medium rounded-lg hover:bg-gray-800 hover:text-white transition-all"
        >
          Go Back
        </button>
        <Link 
          to="/dashboard"
          className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-md transition-all"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage403;