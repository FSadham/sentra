import React, { Suspense } from 'react'
import LottieAnimation from '../lottieFile/LottieAnimation';

function SuspenceLoding({ children, loadtype="loadingData" }) {
    return (
        <Suspense fallback={<LottieAnimation type={loadtype === "shopping" ? "shoppingbag" : "loadingData"} message='Loading data please wait!...' />}>
            {children}
        </Suspense>
    )
}

export default SuspenceLoding