import CameraCardSkeleton from "../skeleton/CameraCardSkeleton"
import LottieAnimation from "../lottieFile/LottieAnimation"
function Loading({ status, error, children }) {
    if (status === "pending") {
        return (
            <CameraCardSkeleton />
        )
    } if (status === "failed") {
        return (
            <LottieAnimation type="error" message={error} />
        )
    }

    return (
        <>{children}</>
    )
}

export default Loading