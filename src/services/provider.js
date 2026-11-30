import { appConfig } from '../config/appConfig.js'
import { subscribeWorkspace } from '../adapters/local/localStore.js'

export function chooseAdapter(local, aws) {
  switch (appConfig.dataProvider) {
    case 'LOCAL': return local
    case 'AWS': return aws
    default: throw new Error('Set VITE_DATA_PROVIDER to LOCAL or AWS.')
  }
}

export const subscribeChanges = chooseAdapter(subscribeWorkspace, () => () => {})
