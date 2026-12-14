/**
 * @athenna/config
 *
 * (c) João Lenon <lenonSec7@gmail.com>
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

import { Config } from '#src'

export default {
  hasEnvironment: Config.exists('app.environment'),
  hasNoMissing: Config.notExists('app.missing'),
  hasAll: Config.existsAll(['app.name', 'app.environment'])
}
