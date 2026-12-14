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
  port: 3000,
  isDefaultPort: () => Config.is('http.port', 3000)
}
