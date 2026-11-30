import { localUserAdapter } from '../adapters/local/localUserAdapter.js'
import { awsUserAdapter } from '../adapters/aws/awsUserAdapter.js'
import { chooseAdapter } from './provider.js'

export const userService = chooseAdapter(localUserAdapter, awsUserAdapter)
