// import LottieAnimation from "../../componant/feedback/lottieFile/LottieAnimation";
import { Link } from "react-router";
import LottieAnimation from "../../componant/feedback/lottieFile/LottieAnimation";


const ErrorPage404 = () => {
  return (
    // استخدام h-screen مع overflow-hidden يمنع الـ scroll تماماً
    <div id="notFound" className="h-screen flex flex-col  sm:block justify-center  w-full px-4 overflow-hidden bg-white">
      
      {/* تصغير الـ lottieWidth قليلاً ليتناسب مع الشاشات الكبيرة */}
         <LottieAnimation type="notFound" lottieWidth="750px" />
      
      <div className="text-center">
        <Link 
          id="backlink" 
          className="text-black font-semibold hover:text-blue-600 mt-6 transition-colors  border-2 border-black px-6 py-2 rounded-full hover:bg-black hover:text-white" 
          to="/dashboard" 
          replace={true}
        >
          Back To Home
        </Link>
      </div>
    </div>
  )
}
export default ErrorPage404