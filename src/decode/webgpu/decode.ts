import {
  HalfFloatType,
  WebGPURenderer
} from 'three/webgpu'

import { createDecodeFunction, DecodeParametersWithRenderer } from '../shared/index.js'
import { warnDeprecated } from '../shared/utils/warn-deprecated.js'
import { QuadRenderer } from './core/QuadRenderer.js'
import { GainMapDecoderMaterial } from './materials/GainMapDecoderMaterial.js'

const decodeImpl = createDecodeFunction({
  renderer: WebGPURenderer,
  createMaterial: (params) => new GainMapDecoderMaterial(params),
  createQuadRenderer: (params) => new QuadRenderer(params)
})

/**
 * Decodes a gain map using WebGPU RenderTarget
 *
 * @deprecated Will be removed in v4.0.0. Use {@link gainMapNode} instead: it is **not a drop-in replacement**, it returns a {@link GainMapNode} instead of a render target, see the [migration guide](https://github.com/MONOGRID/gainmap-js#migrating-to-v400).
 * @category Decoding Functions
 * @group Decoding Functions
 * @example
 * import { decode } from '@monogrid/gainmap-js/webgpu'
 * import {
 *   Mesh,
 *   MeshBasicMaterial,
 *   PerspectiveCamera,
 *   PlaneGeometry,
 *   Scene,
 *   TextureLoader,
 *   WebGPURenderer
 * } from 'three/webgpu'
 *
 * const renderer = new WebGPURenderer()
 *
 * const textureLoader = new TextureLoader()
 *
 * // load SDR Representation
 * const sdr = await textureLoader.loadAsync('sdr.jpg')
 * // load Gain map recovery image
 * const gainMap = await textureLoader.loadAsync('gainmap.jpg')
 * // load metadata
 * const metadata = await (await fetch('metadata.json')).json()
 *
 * const result = await decode({
 *   sdr,
 *   gainMap,
 *   // this allows to use `result.renderTarget.texture` directly
 *   renderer,
 *   // this will restore the full HDR range
 *   maxDisplayBoost: Math.pow(2, metadata.hdrCapacityMax),
 *   ...metadata
 * })
 *
 * const scene = new Scene()
 * // `result` can be used to populate a Texture
 * const mesh = new Mesh(
 *   new PlaneGeometry(),
 *   new MeshBasicMaterial({ map: result.renderTarget.texture })
 * )
 * scene.add(mesh)
 * renderer.render(scene, new PerspectiveCamera())
 *
 * // result must be manually disposed
 * // when you are done using it
 * result.dispose()
 *
 * @param params
 * @returns
 * @throws {Error} if the WebGPURenderer fails to render the gain map
 */
export const decode = async (params: DecodeParametersWithRenderer<WebGPURenderer>): Promise<InstanceType<typeof QuadRenderer<typeof HalfFloatType, InstanceType<typeof GainMapDecoderMaterial>>>> => {
  warnDeprecated('decode()', '@monogrid/gainmap-js/webgpu', 'gainMapNode()')
  // Ensure renderer is defined for the base function
  if (!params.renderer) {
    throw new Error('Renderer is required for decode function')
  }

  const quadRenderer = decodeImpl({
    ...params,
    renderer: params.renderer
  })
  try {
    await quadRenderer.render()
  } catch (e) {
    quadRenderer.disposeOnDemandRenderer()
    throw e
  }
  return quadRenderer
}
