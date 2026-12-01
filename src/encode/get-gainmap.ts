import {
  LinearSRGBColorSpace,
  UnsignedByteType
} from 'three'

import { getDataTexture } from '../core/get-data-texture.js'
import { QuadRenderer } from '../core/QuadRenderer.js'
import { GainMapEncoderMaterial } from './materials/GainMapEncoderMaterial.js'
import { EncodingParametersBase } from './types.js'
/**
 *
 * @param params
 * @returns
 * @category Encoding Functions
 * @group Encoding Functions
 */
export const getGainMap = (params: { sdr: InstanceType<typeof QuadRenderer> } & EncodingParametersBase) => {
  const { image, sdr, renderer } = params

  const dataTexture = getDataTexture(image)

  const material = new GainMapEncoderMaterial({
    ...params,
    sdr: sdr.renderTarget.texture,
    hdr: dataTexture
  })

  const quadRenderer = new QuadRenderer({
    width: dataTexture.image.width,
    height: dataTexture.image.height,
    type: UnsignedByteType,
    colorSpace: LinearSRGBColorSpace,
    material,
    renderer,
    renderTargetOptions: params.renderTargetOptions
  })
  try {
    quadRenderer.render()
  } catch (e) {
    quadRenderer.disposeOnDemandRenderer()
    throw e
  }
  return quadRenderer
}
