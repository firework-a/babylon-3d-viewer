// Mappings for Inspector v1 property section names to Inspector v2 section names.
export const LegacyPropertiesSectionMapping = {
    // Common sections
    ["GENERAL"]: __t("General"),
    ["CUSTOM"]: "Custom",
    ["COMMANDS"]: "Commands",
    ["DEBUG"]: __t("Debug"),
    ["ADVANCED"]: __t("Advanced"),
    ["PROPERTIES"]: __t("Properties"),

    // Transform sections
    ["TRANSFORMATIONS"]: "Transform",
    ["TRANSFORMS"]: "Transform",
    ["TRANSFORM"]: "Transform",

    // Animation sections
    ["ANIMATION"]: __t("Animation"),
    ["ANIMATION RANGES"]: "Animation Ranges",
    ["ANIMATIONS"]: __t("Animation"),
    ["ANIMATION GENERAL CONTROL"]: "Animation Control",
    ["CONTROLS"]: "Control",
    ["INFOS"]: "Info",

    // Camera sections
    ["COLLISIONS"]: "Collision",
    ["LIMITS"]: "Limits",
    ["BEHAVIORS"]: "Behaviors",

    // Material sections
    ["TRANSPARENCY"]: "Transparency",
    ["STENCIL"]: __t("Stencil"),
    ["STENCIL - FRONT"]: "Stencil Front",
    ["STENCIL - BACK"]: "Stencil Back",
    ["TEXTURES"]: __t("Textures"),
    ["LIGHTING & COLORS"]: "Lighting & Colors",
    ["LEVELS"]: "Levels",
    ["NORMAL MAP"]: __t("Normal Map"),
    ["RENDERING"]: __t("Rendering"),
    ["CHANNELS"]: "Channels",

    // PBR Material sections
    ["METALLIC WORKFLOW"]: "Metallic Workflow",
    ["CLEAR COAT"]: __t("Clear Coat"),
    ["IRIDESCENCE"]: "Iridescence",
    ["ANISOTROPIC"]: "Anisotropic",
    ["SHEEN"]: "Sheen",
    ["SUBSURFACE"]: "Subsurface",

    // OpenPBR Material sections
    ["BASE"]: "Base",
    ["SPECULAR"]: __t("Specular"),
    ["COAT"]: "Coat",
    ["FUZZ"]: "Fuzz",
    ["EMISSION"]: "Emission",
    ["THIN FILM"]: "Thin Film",
    ["GEOMETRY"]: "Geometry",

    // Sky Material
    ["SKY"]: "Sky",

    // Multi Material
    ["CHILDREN"]: "Children",

    // Mesh sections
    ["DISPLAY"]: "Display",
    ["DISPLAY OPTIONS"]: "Display Options",
    ["NODE GEOMETRY"]: "Node Geometry",
    ["MORPH TARGETS"]: __t("Morph Targets"),
    ["PHYSICS"]: __t("Physics"),
    ["OCCLUSIONS"]: "Occlusions",
    ["EDGE RENDERING"]: __t("Edge Rendering"),
    ["OUTLINE & OVERLAY"]: "Outlines & Overlays",

    // Light sections
    ["SETUP"]: "Setup",
    ["SHADOWS"]: __t("Shadows"),
    ["SHADOW GENERATOR"]: __t("Shadow Generator"),

    // Particle System sections
    ["NODE PARTICLE EDITOR"]: "Node Particle Editor",
    ["FILE"]: "File",
    ["SNIPPET"]: "Snippet",
    ["ATTRACTORS"]: "Attractors",
    ["IMPOSTORS"]: "Impostors",
    ["EMITTER"]: "Emitter",
    ["SIZE"]: "Size",
    ["LIFETIME"]: "Lifetime",
    ["COLORS"]: __t("Color"),
    ["ROTATION"]: __t("Rotation"),
    ["SPRITESHEET"]: "Spritesheet",

    // Sprite sections
    ["CELLS"]: "Cells",
    ["CELL"]: "Cell",
    ["SCALE"]: __t("Scale"),

    // Post Process sections
    ["CONFIGURATION"]: "Configuration",
    ["BLOOM"]: "Bloom",
    ["CHROMATIC ABERRATION"]: __t("Chromatic Aberration"),
    ["DEPTH OF FIELD"]: __t("Depth of Field"),
    ["FXAA"]: "FXAA",
    ["GLOW LAYER"]: "Glow Layer",
    ["GRAIN"]: "Grain",
    ["IMAGE PROCESSING"]: __t("Image Processing"),
    ["SHARPEN"]: "Sharpen",
    ["OPTIONS"]: __t("Options"),
    ["SSAO"]: "SSAO",
    ["Denoiser"]: "Denoiser",
    ["SSR"]: "SSR",
    [__t("Voxel Shadows")]: __t("Voxel Shadows"),
    [__t("Screenspace Shadows")]: __t("Screenspace Shadows"),
    ["Automatic thickness computation"]: "Automatic Thickness Computation",
    ["Blur"]: "Blur",
    ["Attenuations"]: "Attenuations",
    ["Color space"]: __t("Color Space"),

    // Scene sections
    ["RENDERING MODE"]: __t("Rendering"),
    ["ENVIRONMENT"]: __t("Environment"),
    ["MATERIAL IMAGE PROCESSING"]: __t("Material Image Processing"),

    // Texture sections
    ["PREVIEW"]: "Preview",
    ["ADVANCED TEXTURE PROPERTIES"]: "Advanced Texture Properties",

    // Frame Graph sections
    ["TASKS"]: "Tasks",

    // Metadata
    ["METADATA"]: __t("Metadata"),
    ["XMP METADATA"]: "XMP Metadata",

    // Variants
    ["VARIANTS"]: "Variants",

    // Node Material
    ["INPUTS"]: "Inputs",
} as const;
