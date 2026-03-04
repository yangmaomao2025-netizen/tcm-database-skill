const skill = {
  identifier: 'tcm-database',
  name: 'TCM Database Assistant',
  description: '中医药数据库检索工具，用于查询中药成分、靶点、药理作用、方剂组成、中药功效等',
  version: '1.0.0',
  author: 'OpenClaw Community',
  capabilities: [
    'search_herb_components',
    'search_herb_targets',
    'search_disease_targets',
    'search_formula_composition',
    'search_herb_efficacy'
  ],
  databases: {
    TCMSP: 'https://tcmsp-e.com/',
    TCMID: 'http://www.megabionet.org/tcmid/',
    BATMAN_TCM: 'http://bionet.ncpsb.org.cn/batman-tcm/',
    ETCM: 'http://www.tcmip.cn/ETCM/',
    TCM_ID: 'http://cmdb.biociphers.org/'
  },
  functions: {
    // Search herb components
    async searchHerbComponents(args) {
      const { herbName } = args;
      return {
        herbName: herbName,
        databases: {
          TCMSP: `https://tcmsp-e.com/tcmspsearch.php?qr=${encodeURIComponent(herbName)}`,
          TCMID: `http://www.megabionet.org/tcmid/herb/${encodeURIComponent(herbName)}`
        },
        note: '请在浏览器中打开上述链接查看成分信息'
      };
    },

    // Search herb targets
    async searchHerbTargets(args) {
      const { componentName } = args;
      return {
        componentName: componentName,
        databases: {
          TCMSP: `https://tcmsp-e.com/tcmspsearch.php?qr=${encodeURIComponent(componentName)}`,
          BATMAN_TCM: `http://bionet.ncpsb.org.cn/batman-tcm/`
        },
        note: '请在 BATMAN-TCM 中输入成分名查询靶点信息'
      };
    },

    // Search disease targets
    async searchDiseaseTargets(args) {
      const { diseaseName } = args;
      return {
        diseaseName: diseaseName,
        databases: {
          TCMID: `http://www.megabionet.org/tcmid/`,
          BATMAN_TCM: `http://bionet.ncpsb.org.cn/batman-tcm/`
        },
        note: '请在 TCMID 或 BATMAN-TCM 中搜索疾病相关靶点'
      };
    },

    // Search formula composition
    async searchFormulaComposition(args) {
      const { formulaName } = args;
      return {
        formulaName: formulaName,
        databases: {
          ETCM: `http://www.tcmip.cn/ETCM/`,
          TCM_ID: `http://cmdb.biociphers.org/`
        },
        note: '请在 ETCM 或 TCM-ID 中搜索方剂组成'
      };
    },

    // Search herb efficacy
    async searchHerbEfficacy(args) {
      const { category } = args;
      return {
        category: category,
        databases: {
          ETCM: `http://www.tcmip.cn/ETCM/`
        },
        note: '请在 ETCM 中按功效分类查询中药'
      };
    }
  },

  async execute(command, args) {
    switch (command) {
      case 'herb-components':
        return this.functions.searchHerbComponents(args);
      case 'herb-targets':
        return this.functions.searchHerbTargets(args);
      case 'disease-targets':
        return this.functions.searchDiseaseTargets(args);
      case 'formula':
        return this.functions.searchFormulaComposition(args);
      case 'efficacy':
        return this.functions.searchHerbEfficacy(args);
      default:
        return {
          error: 'Unknown command',
          availableCommands: ['herb-components', 'herb-targets', 'disease-targets', 'formula', 'efficacy'],
          databases: this.databases
        };
    }
  }
};

module.exports = skill;
