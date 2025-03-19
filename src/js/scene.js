import {
  Color,
  WebGLRenderer,
  Scene,
  AxesHelper,
  Raycaster,
  Vector2,
} from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import Stats from 'stats-js'
import LoaderManager from '@/js/managers/LoaderManager'
import GUI from 'lil-gui'
import { Camera } from './components/camera'
import { Light } from './components/lights'
import { setupSky } from './components/sky'
import vertexShader from './glsl/main.vert'
import fragmentShader from './glsl/main.frag'
import gsap from 'gsap'


export default class MainScene {
  canvas
  renderer
  scene
  camera
  controls
  stats
  width
  height
  scene1

  constructor() {
    this.canvas = document.querySelector('.scene')
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.init();
  }

  init = async () => {
    // Preload assets before initiating the scene
    const assets = [
      // {
      //   name: 'model1',
      //   gltf: './assets/scene-2.glb',
      // }
    ]

    await LoaderManager.load(assets)
    this.setScene();
    this.setRender()
    this.modelSetUp();
    this.camera = new Camera(this.scene);
    this.light = new Light(this.scene);
    this.setControls()
    this.setRaycaster()
    this.setAxesHelper();
    this.handleResize()
    this.events()
  }

  setRender() {
    this.renderer = new WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
    })
  }

  setScene() {
    this.scene = new Scene();
    this.scene.background = new Color(0x000000);
  }

  setControls() {
    this.controls = new OrbitControls(this.camera.camera, this.renderer.domElement)
  }

  modelSetUp() {
    // this.scene1 = LoaderManager.assets[`model1`].gltf.scene
    // this.scene.add(this.scene1);
  }

  setAxesHelper() {
    const axesHelper = new AxesHelper(3)
    this.scene.add(axesHelper)
  }

  setGUI() {
    const gui = new GUI()
  }

  events() {
    window.addEventListener('resize', this.handleResize, { passive: true })
    this.draw(0)
  }

  draw = (time) => {
    this.renderer.render(this.scene, this.camera.camera) // render scene
    this.raf = window.requestAnimationFrame(this.draw)
  }

  handleResize = () => {
    this.width = window.innerWidth
    this.height = window.innerHeight

    // Update camera
    this.camera.camera.aspect = this.width / this.height
    this.camera.camera.updateProjectionMatrix()
    this.renderer.setSize(this.width, this.height)
  }

  setRaycaster() {
    this.ray = new Raycaster()
    this.mouse = new Vector2()
  }
}
