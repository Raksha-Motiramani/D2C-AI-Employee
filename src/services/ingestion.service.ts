import { ShopifyConnector }
from "../connectors/shopify.connector"

import { StripeConnector }
from "../connectors/stripe.connector"

import { ZendeskConnector }
from "../connectors/zendesk.connector"

import { saveEvents }
from "./persistence.service"

export async function ingestAll() {

  const connectors = [

    new ShopifyConnector(),

    new StripeConnector(),

    new ZendeskConnector()
  ]

  for (const connector of connectors) {

    const events =
      await connector.sync()

    await saveEvents(events)
  }
}