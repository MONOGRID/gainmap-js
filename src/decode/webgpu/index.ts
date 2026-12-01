export * from '../../core/types.js'
export { RenderTargetNode } from '../../core/webgpu/RenderTargetNode.js'
export * from '../shared/index.js'
export * from './core/QuadRenderer.js'
export * from './decode.js'
export * from './loaders/GainMapLoader.js'
export * from './loaders/GainMapNodeLoader.js'
export * from './loaders/HDRJPGLoader.js'
export * from './loaders/HDRJPGNodeLoader.js'
/**
 * Legacy name
 * @deprecated Will be removed in v4.0.0. Use {@link HDRJPGNodeLoader} instead: it is **not a drop-in replacement**, it returns a {@link GainMapNode} instead of a render target, see the [migration guide](https://github.com/MONOGRID/gainmap-js#migrating-to-v400).
 */
export { HDRJPGLoader as JPEGRLoader } from './loaders/HDRJPGLoader.js'
export * from './materials/GainMapDecoderMaterial.js'
export * from './nodes/GainMapNode.js'
