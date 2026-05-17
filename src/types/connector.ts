import { UnifiedEvent }
from "./unified"

export interface Connector {

  sync(): Promise<UnifiedEvent[]>
}