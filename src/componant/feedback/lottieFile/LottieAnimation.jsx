// 1. الاستيراد الصحيح للمكتبة (بدون أقواس)
import Lottie from "lottie-react";

// 2. استيراد ملفات الـ JSON
import notFound from "../../../assets/lottieFile/notFound3.json";
import shoppingbag from "../../../assets/lottieFile/loadingShoppingBag.json";
import emptyShoping from "../../../assets/lottieFile/emptyShoppingBag.json";
import noData from "../../../assets/lottieFile/emptyShopping2.json";
import loadingData from "../../../assets/lottieFile/loadingData.json";
import error from "../../../assets/lottieFile/error.json";
import success from "../../../assets/lottieFile/successfuly.json";
import forbiden from "../../../assets/lottieFile/forbiden.json";

const lottieFile = {
    notFound: notFound,
    shoppingbag: shoppingbag,
    emptyShoping: emptyShoping,
    noData: noData,
    loadingData: loadingData,
    error: error,
    success: success,
    forbiden:forbiden,
};

function LottieAnimation({ type, message, lottieWidth = "400px" }) {
    // تغيير اسم المتغير هنا من LottieAnimation إلى animationDataChosen
    // لأن اسم الدالة (Component) هو بالفعل LottieAnimation
    const animationDataChosen = lottieFile[type];

    // تأكد من أن الـ type الممرر موجود فعلاً في القائمة أعلاه
    if (!animationDataChosen) {
        console.warn(`Lottie type "${type}" not found in lottieFile object.`);
        return null; 
    }

    return (
       <div className="flex flex-col items-center  w-full">
            <Lottie.default
                animationData={animationDataChosen} 
                loop={true} 
                style={{ 
                    width: '100%', 
                    maxWidth: lottieWidth, 
                }} 
            />
            {message && (
                <h4 className="mt-2 text-sm md:text-base font-medium" 
                    style={{ color: type === "error" ? "red" : "#000" }}>
                    {message}
                </h4>
            )}
        </div>
    );
}

export default LottieAnimation;