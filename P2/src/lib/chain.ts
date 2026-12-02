import { kindFromTitle } from "../components/art/PlantArt"
import { plantOptions } from "../constants"
import type { ChainItem, Planting } from "../types"
import { formatDay } from "./invite"

export function buildChain(plantings: Planting[], simulatedPlant: boolean) {
  const latest = plantings[0]
  // A planting that continued a real invitation: show the real plantings that came before it.
  if (latest?.ancestors !== undefined) {
    const trunk: ChainItem = {
      key: `own-${latest.id}`,
      tag: "YOURS",
      title: latest.title,
      note: latest.note,
      time: `Planted ${latest.date}`,
      photo: latest.photo,
      art: kindFromTitle(latest.title),
    }
    const before: ChainItem[] = [...latest.ancestors].reverse().map((link, index) => {
      const title = plantOptions[link.kind]?.title ?? "A planting"
      return {
        key: `before-${index}`,
        tag: "BEFORE YOU",
        title,
        note: link.note || undefined,
        time: `Planted ${formatDay(link.day)}`,
        art: kindFromTitle(title),
      }
    })
    return {
      trunk,
      roots: before.length > 0 ? before : exampleRoots(),
      count: (latest.ancestorTotal ?? latest.ancestors.length) + 1,
    }
  }

  const ownPlantings = plantings.filter((item) => item.from === "kindness")
  const friendPlanting = plantings.find((item) => item.from === "friend")
  const asEntry = (item: Planting): ChainItem => ({
    key: `own-${item.id}`,
    tag: "YOURS",
    title: item.title,
    note: item.note,
    time: `Planted ${item.date}`,
    photo: item.photo,
    art: kindFromTitle(item.title),
  })
  const trunk: ChainItem = ownPlantings[0]
    ? asEntry(ownPlantings[0])
    : {
        key: "trunk",
        tag: "SIMULATED EXAMPLE",
        title: "A seed in a cup",
        note: "Started on a desk after a friend helped out.",
        time: "Where a chain can begin",
        art: "seed",
        example: true,
      }
  const roots: ChainItem[] = [
    ...exampleRoots(),
    ...(simulatedPlant
      ? [
          {
            key: "grown",
            tag: "NEW GROWTH",
            title: friendPlanting?.title ?? "A rosemary cutting",
            note: friendPlanting?.note,
            time: "Planted just now",
            photo: friendPlanting?.photo,
            art: kindFromTitle(friendPlanting?.title ?? "A cutting"),
            grown: true,
          } as ChainItem,
        ]
      : []),
  ]
  return { trunk, roots, count: undefined as number | undefined }
}

function exampleRoots(): ChainItem[] {
  return [
    {
      key: "ex-bristol",
      tag: "EXAMPLE",
      title: "Basil on a windowsill",
      note: "A sunny spot in the kitchen.",
      time: "Planted in Bristol",
      art: "herb",
      example: true,
    },
    {
      key: "ex-bath",
      tag: "EXAMPLE",
      title: "Young rowan tree",
      note: "For the birds that visit our garden.",
      time: "Planted in Bath",
      art: "tree",
      example: true,
    },
    {
      key: "ex-cardiff",
      tag: "EXAMPLE",
      title: "Nasturtium in a cup",
      time: "Planted in Cardiff",
      art: "seed",
      example: true,
    },
  ]
}
