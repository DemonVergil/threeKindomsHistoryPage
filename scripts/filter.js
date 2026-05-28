/**
 * 三国演义历史事件时间轴 — 人物筛选模块
 * 支持点击人员胶囊筛选时间轴，高亮相关事件
 */
const FilterModule = (() => {
  const HOT_CHARACTERS = [
    '曹操','刘备','孙权','诸葛亮','关羽','张飞','赵云',
    '周瑜','司马懿','吕布','马超','黄忠','姜维','陆逊',
    '张角','董卓','袁绍','孙策','曹丕','邓艾',
  ];

  let activeCharacter = null;
  let allEvents = [];
  let onFilterChange = null; // 回调函数：筛选变更时触发

  function filterByCharacter(name) {
    activeCharacter = name;
    return allEvents.filter(ev =>
      ev.characters && ev.characters.includes(name)
    );
  }

  function resetFilter() {
    activeCharacter = null;
    return allEvents;
  }

  function getActiveCharacter() { return activeCharacter; }

  function getFilteredEvents(events) {
    allEvents = events;
    if (!activeCharacter) return events;
    return filterByCharacter(activeCharacter);
  }

  /** 注册筛选变更回调 */
  function setOnFilterChange(callback) {
    onFilterChange = callback;
  }

  /** 渲染筛选栏标签，并绑定点击事件触发筛选 */
  function renderFilterTags(container, events) {
    if (!container) return;
    allEvents = events;
    container.innerHTML = '';

    const statsMap = {};
    events.forEach(ev => {
      if (ev.characters) {
        ev.characters.forEach(c => { statsMap[c] = (statsMap[c] || 0) + 1; });
      }
    });

    // 全部按钮
    const allTag = document.createElement('button');
    allTag.className = 'filter-bar__tag filter-bar__tag--active';
    allTag.textContent = `全部 (${events.length})`;
    allTag.title = '显示全部事件';
    allTag.addEventListener('click', () => {
      activeCharacter = null;
      updateTagStyles(container);
      if (onFilterChange) onFilterChange(null);
    });
    container.appendChild(allTag);

    // 人物标签
    HOT_CHARACTERS.forEach(name => {
      const count = statsMap[name] || 0;
      if (count === 0) return;
      const tag = document.createElement('button');
      tag.className = 'filter-bar__tag';
      tag.textContent = `${name} (${count})`;
      tag.title = `筛选涉及${name}的 ${count} 条事件`;
      tag.dataset.character = name;

      tag.addEventListener('click', () => {
        if (activeCharacter === name) {
          // 再次点击取消筛选
          activeCharacter = null;
          updateTagStyles(container);
          if (onFilterChange) onFilterChange(null);
        } else {
          activeCharacter = name;
          updateTagStyles(container);
          const filtered = filterByCharacter(name);
          if (onFilterChange) onFilterChange(name, filtered);
        }
      });

      container.appendChild(tag);
    });
  }

  function updateTagStyles(container) {
    container.querySelectorAll('.filter-bar__tag').forEach(tag => {
      if (tag.dataset.character === activeCharacter) {
        tag.classList.add('filter-bar__tag--active');
      } else {
        tag.classList.remove('filter-bar__tag--active');
      }
    });
  }

  return {
    filterByCharacter,
    resetFilter,
    getActiveCharacter,
    getFilteredEvents,
    renderFilterTags,
    setOnFilterChange,
    HOT_CHARACTERS,
  };
})();

window.FilterModule = FilterModule;
