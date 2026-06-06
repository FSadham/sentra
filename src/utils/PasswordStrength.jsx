function calculateStrength(password) {
  let score = 0

  if (password?.length >= 8) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++

  return score
}

function PasswordStrength({ password }) {
  const strength = calculateStrength(password)

  const colors = [
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-green-500"
  ]

  return (
    <div className="mt-2">
      <div className="w-full bg-gray-200 h-2 rounded">
        <div
          className={`h-2 rounded transition-all ${
            colors[strength - 1] || ""
          }`}
          style={{ width: `${strength * 25}%` }}
        />
      </div>
    </div>
  )
}

export default PasswordStrength
