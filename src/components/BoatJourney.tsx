import { BoatLogo } from "./svg/BoatLogo"

// El recorrido lo dibuja useBoatJourney; React solo crea el barco.
export function BoatJourney() {
  return (
    <div className="boat" aria-hidden="true">
      <div className="boat-bob">
        <BoatLogo />
      </div>
    </div>
  )
}
