import { authSim } from './authSim.js'
import { officeRouter } from './officeRouter.js'

export default function App() {
  const profile = authSim()

  return `
    <div class="h-screen">
      ${officeRouter(profile)}
    </div>
  `
}
