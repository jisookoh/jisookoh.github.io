// Source: chakra-ui/ark 5.39.3 documentation. MIT; see THIRD_PARTY_NOTICES.md.
export const catalogData = [
  {
    "id": "accordion",
    "title": "아코디언",
    "description": "제목을 눌러 각 항목의 내용을 펼치거나 접습니다.",
    "url": "https://ark-ui.com/docs/components/accordion",
    "examples": [
      {
        "id": "basic",
        "title": "기본값",
        "description": "Set the defaultValue prop to specify which item should be expanded by default.",
        "source": "accordion/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the value and onValueChange props to control the expanded items.",
        "source": "accordion/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the accordion is to use the RootProvider component and the useAccordion hook. This way you can access the state and methods from outside the component.",
        "source": "accordion/root-provider"
      },
      {
        "id": "collapsible",
        "title": "접기",
        "description": "Use the collapsible prop to allow the user to collapse all panels.",
        "source": "accordion/collapsible"
      },
      {
        "id": "multiple",
        "title": "다중 선택",
        "description": "Use the multiple prop to allow multiple panels to be expanded simultaneously.",
        "source": "accordion/multiple"
      },
      {
        "id": "horizontal",
        "title": "가로",
        "description": "By default, the Accordion is oriented vertically. Use the orientation prop to switch to a horizontal layout.",
        "source": "accordion/horizontal"
      },
      {
        "id": "lazy-mount",
        "title": "지연 마운트",
        "description": "Use the lazyMount prop to defer rendering of accordion content until the item is expanded. Combine with unmountOnExit to unmount content when collapsed, freeing up resources.",
        "source": "accordion/lazy-mount"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Use Accordion.Context or useAccordionContext to access the accordion state.",
        "source": "accordion/context"
      },
      {
        "id": "item-context",
        "title": "항목 상태",
        "description": "Use Accordion.ItemContext or useAccordionItemContext to access the state of an accordion item.",
        "source": "accordion/item-context"
      }
    ],
    "english": "Accordion"
  },
  {
    "id": "angle-slider",
    "title": "각도 슬라이더",
    "description": "원 위의 손잡이를 돌려 각도를 조절합니다.",
    "url": "https://ark-ui.com/docs/components/angle-slider",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "Here's a basic example of the Angle Slider component.",
        "source": "angle-slider/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the value and onValueChange props to control the value of the Angle Slider.",
        "source": "angle-slider/controlled"
      },
      {
        "id": "step",
        "title": "단계",
        "description": "Use the step prop to set the discrete steps of the Angle Slider.",
        "source": "angle-slider/step"
      }
    ],
    "english": "Angle Slider"
  },
  {
    "id": "avatar",
    "title": "아바타",
    "description": "프로필 사진을 표시하고, 사진이 없을 때는 이름이나 이니셜을 보여 줍니다.",
    "url": "https://ark-ui.com/docs/components/avatar",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "Display a user's profile image with a fallback.",
        "source": "avatar/basic"
      },
      {
        "id": "events",
        "title": "이벤트",
        "description": "Use onStatusChange to listen for loading state changes.",
        "source": "avatar/events"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the avatar is to use the RootProvider component and the useAvatar hook. This way you can access the state and methods from outside the component.",
        "source": "avatar/root-provider"
      }
    ],
    "english": "Avatar"
  },
  {
    "id": "carousel",
    "title": "캐러셀",
    "description": "사진이나 콘텐츠를 한 장씩 넘겨 봅니다.",
    "url": "https://ark-ui.com/docs/components/carousel",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "carousel/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "To create a controlled Carousel component, you can manage the state of the carousel using the page prop and update it when the onPageChange event handler is called:",
        "source": "carousel/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the carousel is to use the RootProvider component and the useCarousel hook. This way you can access the state and methods from outside the component.",
        "source": "carousel/root-provider"
      },
      {
        "id": "autoplay",
        "title": "자동 재생",
        "description": "Pass the autoplay and loop props to Carousel.Root to make the carousel play automatically.",
        "source": "carousel/autoplay"
      },
      {
        "id": "pause-on-hover",
        "title": "마우스를 올리면 일시 정지",
        "description": "This feature isn't built-in, but you can use the play() and pause() methods from Carousel.Context to implement pause on hover.",
        "source": "carousel/pause-on-hover"
      },
      {
        "id": "thumbnail-indicator",
        "title": "미리보기 표시기",
        "description": "Replace default indicator dots with image thumbnails. Render each thumbnail inside Carousel.Indicator to create a visual preview of each slide:",
        "source": "carousel/thumbnail-indicator"
      },
      {
        "id": "vertical",
        "title": "세로",
        "description": "Add the orientation=\"vertical\" prop to Carousel.Root to switch the carousel to vertical scrolling. This can be helpful for displaying vertical galleries or content feeds.",
        "source": "carousel/vertical"
      },
      {
        "id": "dynamic-slides",
        "title": "동적",
        "description": "Manage slides dynamically by storing them in state and syncing the carousel page. Pass the page prop and onPageChange handler to Carousel.Root, and update slideCount when slides are added or removed. This demonstrates bidirectional state synchronization between your component state and the carousel.",
        "source": "carousel/dynamic-slides"
      },
      {
        "id": "scroll-to",
        "title": "슬라이드 이동",
        "description": "Use Carousel.Context to access the carousel API and call api.scrollToIndex(index) to programmatically navigate to a specific slide. This is useful for creating custom navigation or jump-to-slide functionality.",
        "source": "carousel/scroll-to"
      },
      {
        "id": "slides-per-page",
        "title": "페이지당 슬라이드 수",
        "description": "Display multiple slides simultaneously by setting the slidesPerPage prop on Carousel.Root. Use api.pageSnapPoints from Carousel.Context to render the correct number of indicators based on pages rather than individual slides. Add the spacing prop to control the gap between slides.",
        "source": "carousel/slides-per-page"
      },
      {
        "id": "spacing",
        "title": "간격",
        "description": "Control the gap between slides using the spacing prop on Carousel.Root. Combine it with slidesPerPage to create layouts that show partial previews of adjacent slides.",
        "source": "carousel/spacing"
      },
      {
        "id": "variable-size",
        "title": "가변 크기",
        "description": "To allow slides with different widths, set the autoSize prop on Carousel.Root. This lets each Carousel.Item define its own width, and the carousel will adjust automatically. You can also use the snapAlign prop on individual items to control where each one snaps into view.",
        "source": "carousel/variable-size"
      }
    ],
    "english": "Carousel"
  },
  {
    "id": "checkbox",
    "title": "체크박스",
    "description": "여러 항목을 독립적으로 선택하고 해제합니다.",
    "url": "https://ark-ui.com/docs/components/checkbox",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "checkbox/basic"
      },
      {
        "id": "default-checked",
        "title": "기본 선택",
        "description": "Use the defaultChecked prop to set the initial checked state in an uncontrolled manner. The checkbox will manage its own state internally.",
        "source": "checkbox/default-checked"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the checked and onCheckedChange props to programatically control the checkbox's state.",
        "source": "checkbox/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the checkbox is to use the RootProvider component and the useCheckbox hook. This way you can access the state and methods from outside the component.",
        "source": "checkbox/root-provider"
      },
      {
        "id": "disabled",
        "title": "비활성",
        "description": "Use the disabled prop to make the checkbox non-interactive.",
        "source": "checkbox/disabled"
      },
      {
        "id": "indeterminate",
        "title": "일부 선택",
        "description": "Use the indeterminate prop to create a checkbox in an indeterminate state (partially checked).",
        "source": "checkbox/indeterminate"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "The checkbox integrates smoothly with the Field component to handle form state, helper text, and error text for proper accessibility.",
        "source": "checkbox/with-field"
      },
      {
        "id": "with-form",
        "title": "폼",
        "description": "Pass the name and value props to the Checkbox.Root component to make the checkbox part of a form. The checkbox's value will be submitted with the form when the user submits it.",
        "source": "checkbox/with-form"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access the checkbox's state and methods with Checkbox.Context or the useCheckboxContext hook.",
        "source": "checkbox/context"
      },
      {
        "id": "group",
        "title": "그룹 선택",
        "description": "Access the checkbox's state and methods with Checkbox.Context or the useCheckboxContext hook. ## Checkbox Group Use the Checkbox.Group component to manage a group of checkboxes. The Checkbox.Group component manages the state of the checkboxes and provides a way to access the checked values.",
        "source": "checkbox/group"
      },
      {
        "id": "group-controlled",
        "title": "그룹 선택 제어",
        "description": "Use the value and onValueChange props to programmatically control the checkbox group's state. This example demonstrates how to manage selected checkboxes in an array and display the current selection.",
        "source": "checkbox/group-controlled"
      },
      {
        "id": "group-provider",
        "title": "그룹 프로바이더",
        "description": "Use the useCheckboxGroup hook to create the checkbox group store and pass it to the Checkbox.GroupProvider component. This provides maximum control over the group programmatically, similar to how RootProvider works for individual checkboxes.",
        "source": "checkbox/group-provider"
      },
      {
        "id": "group-with-invalid",
        "title": "그룹 오류 상태",
        "description": "Use the invalid prop on Checkbox.Group to mark the entire group as invalid for validation purposes. This applies the invalid state to all checkboxes within the group.",
        "source": "checkbox/group-with-invalid"
      },
      {
        "id": "group-with-max-selected",
        "title": "그룹 선택 수 제한",
        "description": "Use the maxSelectedValues prop to limit the number of checkboxes that can be selected at once. Once the maximum is reached, remaining checkboxes become disabled.",
        "source": "checkbox/group-with-max-selected"
      },
      {
        "id": "group-with-select-all",
        "title": "그룹 전체 선택",
        "description": "Implement a \"select all\" checkbox that controls all checkboxes within a group. The parent checkbox automatically shows an indeterminate state when some (but not all) items are selected, and becomes fully checked when all items are selected.",
        "source": "checkbox/group-with-select-all"
      },
      {
        "id": "group-with-form",
        "title": "그룹 폼 제출",
        "description": "Use the Checkbox.Group component within a form to handle multiple checkbox values with form submission. The name prop ensures all selected values are collected as an array when the form is submitted using FormData.getAll().",
        "source": "checkbox/group-with-form"
      },
      {
        "id": "group-with-fieldset",
        "title": "체크박스 필드 그룹",
        "description": "Use the Fieldset component with Checkbox.Group to provide semantic grouping with legend, helper text, and error text support.",
        "source": "checkbox/group-with-fieldset"
      }
    ],
    "english": "Checkbox"
  },
  {
    "id": "clipboard",
    "title": "클립보드",
    "description": "버튼을 눌러 텍스트를 클립보드에 복사합니다.",
    "url": "https://ark-ui.com/docs/components/clipboard",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "clipboard/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Control the clipboard value externally by managing the state yourself and using onValueChange to handle updates.",
        "source": "clipboard/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the clipboard is to use the RootProvider component and the useClipboard hook. This way you can access the state and methods from outside the component.",
        "source": "clipboard/root-provider"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access the clipboard's state with Clipboard.Context or the useClipboardContext hook. You get properties like copied, value, and setValue. > Alternatively, you can use the useClipboardContext hook to access the clipboard context.",
        "source": "clipboard/context"
      },
      {
        "id": "copy-status",
        "title": "복사 상태",
        "description": "Use the onStatusChange prop to listen for copy operations. It exposes a copied property that you can use to display a success message.",
        "source": "clipboard/copy-status"
      },
      {
        "id": "timeout",
        "title": "유지 시간",
        "description": "Configure the copy status timeout duration using the timeout prop. Default is 3000ms (3 seconds).",
        "source": "clipboard/timeout"
      },
      {
        "id": "value-text",
        "title": "값 텍스트",
        "description": "Use Clipboard.ValueText to display the current clipboard value.",
        "source": "clipboard/value-text"
      }
    ],
    "english": "Clipboard"
  },
  {
    "id": "collapsible",
    "title": "접기·펼치기",
    "description": "필요할 때만 추가 정보를 펼쳐 봅니다.",
    "url": "https://ark-ui.com/docs/components/collapsible",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "collapsible/basic"
      },
      {
        "id": "disabled",
        "title": "비활성",
        "description": "Use the disabled prop to disable the collapsible and prevent it from being toggled.",
        "source": "collapsible/disabled"
      },
      {
        "id": "partial-collapse",
        "title": "일부 접기",
        "description": "Use the collapsedHeight or collapsedWidth props to create a \"show more/less\" pattern. When set, the content maintains the specified dimensions when collapsed instead of collapsing to 0px. We expose the --collapsed-height or --collapsed-width variables to use in your CSS animations.",
        "source": "collapsible/partial-collapse"
      },
      {
        "id": "nested",
        "title": "중첩 접기",
        "description": "You can nest collapsibles within collapsibles to create hierarchical content structures.",
        "source": "collapsible/nested"
      },
      {
        "id": "lazy-mount",
        "title": "지연 마운트",
        "description": "Use lazyMount to delay mounting the content until first opened, and unmountOnExit to remove it from the DOM when collapsed. Combining both ensures the component is only in the DOM while expanded.",
        "source": "collapsible/lazy-mount"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the collapsible is to use the RootProvider component and the useCollapsible hook. This way you can access the state and methods from outside the component.",
        "source": "collapsible/root-provider"
      }
    ],
    "english": "Collapsible"
  },
  {
    "id": "color-picker",
    "title": "색상 선택",
    "description": "색상 영역과 슬라이더에서 원하는 색을 고릅니다.",
    "url": "https://ark-ui.com/docs/components/color-picker",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "color-picker/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the value and onValueChange props to programatically control the color picker's state.",
        "source": "color-picker/controlled"
      },
      {
        "id": "open-controlled",
        "title": "열림 상태 제어",
        "description": "Control the open state of the color picker popover programmatically using the open and onOpenChange props.",
        "source": "color-picker/open-controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the color picker is to use the RootProvider component and the useColorPicker hook. This way you can access the state and methods from outside the component.",
        "source": "color-picker/root-provider"
      },
      {
        "id": "disabled",
        "title": "비활성",
        "description": "Use the disabled prop to disable the color picker.",
        "source": "color-picker/disabled"
      },
      {
        "id": "inline",
        "title": "인라인",
        "description": "Render the color picker inline without a popover by using the inline prop.",
        "source": "color-picker/inline"
      },
      {
        "id": "input-only",
        "title": "입력창만 표시",
        "description": "A minimal color picker with just an input field, value swatch, and eye dropper trigger.",
        "source": "color-picker/input-only"
      },
      {
        "id": "slider-only",
        "title": "슬라이더만 표시",
        "description": "Display only the channel sliders for RGB color selection.",
        "source": "color-picker/slider-only"
      },
      {
        "id": "swatch-only",
        "title": "색상 견본만 표시",
        "description": "A simple color picker with only preset color swatches.",
        "source": "color-picker/swatch-only"
      },
      {
        "id": "swatches",
        "title": "색상 견본",
        "description": "Include preset color swatches in the color picker content for quick color selection.",
        "source": "color-picker/swatches"
      },
      {
        "id": "value-swatch",
        "title": "선택한 색상",
        "description": "Display the current color value as a swatch alongside the color area and sliders.",
        "source": "color-picker/value-swatch"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "The Field component helps manage form-related state and accessibility attributes of a color picker. It includes handling ARIA labels, helper text, and error text to ensure proper accessibility.",
        "source": "color-picker/with-field"
      },
      {
        "id": "form-usage",
        "title": "폼에서 사용",
        "description": "Integrate the color picker with form libraries like React Hook Form using the HiddenInput component.",
        "source": "color-picker/form-usage"
      },
      {
        "id": "inside-dialog",
        "title": "대화상자 안에서 사용",
        "description": "Here's an example of how to use the color picker inside a dialog.",
        "source": "color-picker/inside-dialog"
      }
    ],
    "english": "Color Picker"
  },
  {
    "id": "combobox",
    "title": "콤보박스",
    "description": "검색어를 입력해 목록을 좁히고 원하는 항목을 선택합니다.",
    "url": "https://ark-ui.com/docs/components/combobox",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "combobox/basic"
      },
      {
        "id": "auto-highlight",
        "title": "첫 항목 강조",
        "description": "Automatically highlight the first matching item as the user types by setting inputBehavior=\"autohighlight\".",
        "source": "combobox/auto-highlight"
      },
      {
        "id": "inline-autocomplete",
        "title": "인라인 자동 완성",
        "description": "Complete the input value with the first matching item by setting inputBehavior=\"autocomplete\". Use with startsWith filter for best results.",
        "source": "combobox/inline-autocomplete"
      },
      {
        "id": "grouping",
        "title": "그룹화",
        "description": "To group related combobox items, use the groupBy prop on the collection and collection.group() to iterate the groups.",
        "source": "combobox/grouping"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "The Field component helps manage form-related state and accessibility attributes of a combobox. It includes handling ARIA labels, helper text, and error text to ensure proper accessibility.",
        "source": "combobox/with-field"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access the combobox's state with Combobox.Context or the useComboboxContext hook—useful for displaying the selected value or building custom UI.",
        "source": "combobox/context"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the combobox is to use the RootProvider component and the useCombobox hook. This way you can access the state and methods from outside the component.",
        "source": "combobox/root-provider"
      },
      {
        "id": "links",
        "title": "링크",
        "description": "Use the asChild prop to render the combobox items as links.",
        "source": "combobox/links"
      },
      {
        "id": "rehydrate-value",
        "title": "기존 선택 복원",
        "description": "When a combobox has a defaultValue or value but the collection is not loaded yet, you can rehydrate the value to populate the input.",
        "source": "combobox/rehydrate-value"
      },
      {
        "id": "highlight-matching-text",
        "title": "일치하는 글자 강조",
        "description": "Highlight the matching search text in combobox items based on the user's input.",
        "source": "combobox/highlight-matching-text"
      },
      {
        "id": "dynamic",
        "title": "동적",
        "description": "Generate combobox items dynamically based on user input. This is useful for creating suggestions or autocomplete functionality.",
        "source": "combobox/dynamic"
      },
      {
        "id": "creatable",
        "title": "새 항목 추가",
        "description": "Allow users to create new options when their search doesn't match any existing items. This is useful for tags, categories, or other custom values.",
        "source": "combobox/creatable"
      },
      {
        "id": "multiple",
        "title": "여러 항목 선택",
        "description": "Enable multiple selection by setting the multiple prop. Selected items can be displayed as tags above the input.",
        "source": "combobox/multiple"
      },
      {
        "id": "async-search",
        "title": "비동기 검색",
        "description": "Load options asynchronously based on user input using the useAsyncList hook. This is useful for searching large datasets or fetching data from an API.",
        "source": "combobox/async-search"
      },
      {
        "id": "virtualized",
        "title": "가상화",
        "description": "For very large lists, use virtualization with @tanstack/virtual to render only the visible items. Pass the scrollToIndexFn prop to enable keyboard navigation within the virtualized list.",
        "source": "combobox/virtualized"
      },
      {
        "id": "custom-object",
        "title": "사용자 정의 객체",
        "description": "Use the itemToString and itemToValue props to map custom objects to the required interface.",
        "source": "combobox/custom-object"
      },
      {
        "id": "limit-results",
        "title": "결과 수 제한",
        "description": "Use the limit property on useListCollection to limit the number of rendered items in the DOM.",
        "source": "combobox/limit-results"
      }
    ],
    "english": "Combobox"
  },
  {
    "id": "date-input",
    "title": "날짜 입력",
    "description": "연도와 월, 일을 나누어 입력합니다.",
    "url": "https://ark-ui.com/docs/components/date-input",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "date-input/basic"
      },
      {
        "id": "default-value",
        "title": "기본값",
        "description": "Use the defaultValue prop with parseDate to set the initial date value.",
        "source": "date-input/default-value"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the value and onValueChange props to control the date input's value programmatically.",
        "source": "date-input/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the date input is to use the RootProvider component and the useDateInput hook. This way you can access the state and methods from outside the component.",
        "source": "date-input/root-provider"
      },
      {
        "id": "granularity",
        "title": "단위",
        "description": "Use the granularity prop to control which date fields are displayed. Supported values are day, hour, minute, and second.",
        "source": "date-input/granularity"
      },
      {
        "id": "time-only",
        "title": "시간만 입력",
        "description": "To create a time-only input, set granularity to minute (or second) and provide a formatter that only includes time fields. Use the hourCycle prop to switch between 12 and 24 hour formats.",
        "source": "date-input/time-only"
      },
      {
        "id": "range",
        "title": "범위",
        "description": "To create a date input that allows a range selection, set the selectionMode prop to range and render two SegmentGroup components with index props set to 0 and 1.",
        "source": "date-input/range"
      },
      {
        "id": "min-max",
        "title": "최솟값과 최댓값",
        "description": "Use the min and max props with parseDate to restrict the selectable date range. Dates outside this range will be marked as invalid.",
        "source": "date-input/min-max"
      },
      {
        "id": "disabled",
        "title": "비활성",
        "description": "Use the disabled prop to prevent user interaction with the date input.",
        "source": "date-input/disabled"
      },
      {
        "id": "read-only",
        "title": "읽기 전용",
        "description": "Use the readOnly prop to make the date input non-editable while still being focusable.",
        "source": "date-input/read-only"
      },
      {
        "id": "invalid",
        "title": "유효하지 않음",
        "description": "Use the invalid prop to indicate an error state on the date input.",
        "source": "date-input/invalid"
      },
      {
        "id": "leading-zeros",
        "title": "앞자리 0 표시",
        "description": "Use the shouldForceLeadingZeros prop to toggle whether numeric segments are padded with a leading zero.",
        "source": "date-input/leading-zeros"
      },
      {
        "id": "localized",
        "title": "지역별 형식",
        "description": "Use the locale prop to set the language and regional formatting of the date segments.",
        "source": "date-input/localized"
      },
      {
        "id": "rtl",
        "title": "오른쪽에서 왼쪽으로",
        "description": "Set the dir prop to rtl for right-to-left language support.",
        "source": "date-input/rtl"
      },
      {
        "id": "with-clear-button",
        "title": "지우기 버튼",
        "description": "Use useDateInput via RootProvider to access the clearValue method and render a clear button alongside the input.",
        "source": "date-input/with-clear-button"
      },
      {
        "id": "with-date-picker",
        "title": "달력과 함께 사용",
        "description": "Combine DateInput with DatePicker by syncing their values using onValueChange to provide both typed and calendar-based date selection.",
        "source": "date-input/with-date-picker"
      }
    ],
    "english": "Date Input"
  },
  {
    "id": "date-picker",
    "title": "날짜 선택",
    "description": "달력에서 날짜나 기간을 선택합니다.",
    "url": "https://ark-ui.com/docs/components/date-picker",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "date-picker/basic"
      },
      {
        "id": "default-value",
        "title": "기본값",
        "description": "Use the defaultValue prop with parseDate to set the initial date value.",
        "source": "date-picker/default-value"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the value and onValueChange props to control the date picker's value programmatically.",
        "source": "date-picker/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the date picker is to use the RootProvider component and the useDatePicker hook. This way you can access the state and methods from outside the component.",
        "source": "date-picker/root-provider"
      },
      {
        "id": "default-view",
        "title": "시작 화면",
        "description": "Use the defaultView prop to set which view (day, month, or year) the calendar opens to initially.",
        "source": "date-picker/default-view"
      },
      {
        "id": "month-year-select",
        "title": "연도와 월 선택",
        "description": "Use MonthSelect and YearSelect components to create a header with dropdown selects for quick month/year navigation, alongside the prev/next triggers.",
        "source": "date-picker/month-year-select"
      },
      {
        "id": "range-selection",
        "title": "범위",
        "description": "To create a date picker that allows a range selection, you need to: - Set the selectionMode prop to range. - Render multiple inputs with the index prop set to 0 and 1.",
        "source": "date-picker/range-selection"
      },
      {
        "id": "multi-selection",
        "title": "다중 선택",
        "description": "Use the selectionMode=\"multiple\" prop to allow selecting multiple dates. This example also shows how to display selected dates as removable tags.",
        "source": "date-picker/multi-selection"
      },
      {
        "id": "max-selected-dates",
        "title": "최대 선택 일수",
        "description": "Use the maxSelectedDates prop with selectionMode=\"multiple\" to limit the number of dates that can be selected. In this example, users can select up to 3 dates.",
        "source": "date-picker/max-selected-dates"
      },
      {
        "id": "multiple-months",
        "title": "여러 달 표시",
        "description": "To create a date picker that displays multiple months side by side: - Set the numOfMonths prop to the number of months you want to display. - Use the datePicker.getOffset({ months: 1 }) to get data for the next month.",
        "source": "date-picker/multiple-months"
      },
      {
        "id": "presets",
        "title": "미리 지정한 날짜",
        "description": "Use the DatePicker.PresetTrigger component to add quick-select preset options like \"Last 7 days\" or \"This month\".",
        "source": "date-picker/presets"
      },
      {
        "id": "min-max",
        "title": "최솟값과 최댓값",
        "description": "Use the min and max props with parseDate to restrict the selectable date range. Dates outside this range will be disabled.",
        "source": "date-picker/min-max"
      },
      {
        "id": "unavailable",
        "title": "선택 불가 날짜",
        "description": "Use the isDateUnavailable prop to mark specific dates as unavailable. This example disables weekends.",
        "source": "date-picker/unavailable"
      },
      {
        "id": "locale",
        "title": "언어와 지역",
        "description": "Use the locale prop to set the language and formatting, and startOfWeek to set the first day of the week (0 = Sunday, 1 = Monday, etc.).",
        "source": "date-picker/locale"
      },
      {
        "id": "month-picker",
        "title": "월 선택",
        "description": "Create a month-only picker by setting defaultView=\"month\" and minView=\"month\". Use custom format and parse functions to handle month/year input format.",
        "source": "date-picker/month-picker"
      },
      {
        "id": "year-picker",
        "title": "연도 선택",
        "description": "Create a year-only picker by setting defaultView=\"year\" and minView=\"year\". Use custom format and parse functions to handle year-only input format.",
        "source": "date-picker/year-picker"
      },
      {
        "id": "inline",
        "title": "인라인",
        "description": "Use the inline prop to display the date picker directly on the page, without a popup. > When using the inline prop, omit the Portal, Positioner, and Content components to render the calendar inline > within your layout.",
        "source": "date-picker/inline"
      },
      {
        "id": "format-parse",
        "title": "날짜 형식 지정",
        "description": "Use the parse prop to implement custom date parsing logic. This allows users to enter dates in flexible formats like \"25/12\" or \"25/12/24\" which are automatically converted to valid dates.",
        "source": "date-picker/format-parse"
      },
      {
        "id": "month-picker-range",
        "title": "월 범위 선택",
        "description": "Create a month range picker by combining selectionMode=\"range\" with defaultView=\"month\" and minView=\"month\". This is useful for selecting billing periods or date ranges by month.",
        "source": "date-picker/month-picker-range"
      },
      {
        "id": "year-picker-range",
        "title": "연도 범위",
        "description": "Create a year range picker by combining selectionMode=\"range\" with defaultView=\"year\" and minView=\"year\". This is useful for selecting multi-year periods.",
        "source": "date-picker/year-picker-range"
      },
      {
        "id": "select-today",
        "title": "오늘 선택",
        "description": "Use the selectToday method from the date picker context to add a \"Today\" button that quickly selects the current date.",
        "source": "date-picker/select-today"
      },
      {
        "id": "fixed-weeks",
        "title": "주 개수 고정",
        "description": "Use the fixedWeeks prop to always display 6 weeks in the calendar, preventing layout shifts when navigating between months.",
        "source": "date-picker/fixed-weeks"
      },
      {
        "id": "form",
        "title": "폼",
        "description": "Use the name prop to integrate the date picker with native HTML forms. The selected date value will be submitted as form data. This example also uses isDateUnavailable to disable weekends.",
        "source": "date-picker/form"
      },
      {
        "id": "with-time",
        "title": "시간 포함",
        "description": "Integrate a time input with the date picker using CalendarDateTime from @internationalized/date. The time input updates the hour and minute of the selected date value.",
        "source": "date-picker/with-time"
      }
    ],
    "english": "Date Picker"
  },
  {
    "id": "dialog",
    "title": "대화상자",
    "description": "현재 화면 위에 창을 띄워 정보를 보여 주거나 확인을 요청합니다.",
    "url": "https://ark-ui.com/docs/components/dialog",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "dialog/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Manage the dialog state using the open and onOpenChange props.",
        "source": "dialog/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the dialog is to use the RootProvider component and the useDialog hook. This way you can access the state and methods from outside the component.",
        "source": "dialog/root-provider"
      },
      {
        "id": "alert-dialog",
        "title": "경고 대화상자",
        "description": "For critical confirmations or destructive actions, use role=\"alertdialog\". Alert dialogs differ from regular dialogs in important ways: - Automatic focus: The close/cancel button receives focus when opened, prioritizing the safest action - Requires explicit dismissal: Cannot be closed by clicking outside, only via button clicks or Escape key",
        "source": "dialog/alert-dialog"
      },
      {
        "id": "lazy-mount",
        "title": "지연 마운트",
        "description": "Use lazyMount to render dialog content only when first opened. Combine with unmountOnExit to unmount when closed, freeing up resources. Prefer this over conditionally rendering Dialog.Root—see Conditional Rendering.",
        "source": "dialog/lazy-mount"
      },
      {
        "id": "initial-focus",
        "title": "초기 포커스",
        "description": "Use initialFocusEl to control which element receives focus when the dialog opens.",
        "source": "dialog/initial-focus"
      },
      {
        "id": "final-focus",
        "title": "닫은 뒤 포커스",
        "description": "Use finalFocusEl to control which element receives focus when the dialog closes. Defaults to the trigger element.",
        "source": "dialog/final-focus"
      },
      {
        "id": "non-modal",
        "title": "배경 조작 허용",
        "description": "Use modal={false} to allow interaction with elements outside the dialog. Disables focus trapping and scroll prevention.",
        "source": "dialog/non-modal"
      },
      {
        "id": "inside-scroll",
        "title": "내부 스크롤",
        "description": "Make the content area scrollable while keeping header and footer fixed using maxHeight and overflow: auto.",
        "source": "dialog/inside-scroll"
      },
      {
        "id": "outside-scroll",
        "title": "외부 스크롤",
        "description": "Make the positioner scrollable so the dialog can extend beyond the viewport.",
        "source": "dialog/outside-scroll"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access the dialog's state and methods with Dialog.Context or the useDialogContext hook.",
        "source": "dialog/context"
      },
      {
        "id": "open-from-menu",
        "title": "메뉴에서 열기",
        "description": "Open a dialog imperatively from a menu item using the onClick handler.",
        "source": "dialog/open-from-menu"
      },
      {
        "id": "nested",
        "title": "중첩",
        "description": "Nest dialogs within one another. The parent receives data-has-nested and --nested-layer-count CSS variable for styling effects like zoom-out:",
        "source": "dialog/nested"
      },
      {
        "id": "multiple-triggers",
        "title": "여러 트리거",
        "description": "Share a single dialog across multiple trigger elements. Pass a value to each Dialog.Trigger and use onTriggerValueChange to update the dialog content based on which trigger was clicked.",
        "source": "dialog/multiple-triggers"
      },
      {
        "id": "confirmation",
        "title": "확인 요청",
        "description": "Intercept close attempts to show confirmation prompts, preventing data loss from unsaved changes.",
        "source": "dialog/confirmation"
      }
    ],
    "english": "Dialog"
  },
  {
    "id": "drawer",
    "title": "드로어",
    "description": "화면 가장자리에서 패널을 열고 밀어서 닫습니다.",
    "url": "https://ark-ui.com/docs/components/drawer",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "drawer/basic"
      },
      {
        "id": "swipe-direction",
        "title": "밀기 방향",
        "description": "Use the swipeDirection prop to control which edge the drawer slides in from.",
        "source": "drawer/swipe-direction"
      },
      {
        "id": "snap-points",
        "title": "멈춤 위치",
        "description": "Use the snapPoints prop to define intermediate positions the drawer can snap to.",
        "source": "drawer/snap-points"
      },
      {
        "id": "modal",
        "title": "모달",
        "description": "Set modal to false to allow interaction with the rest of the page while the drawer is open.",
        "source": "drawer/modal"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the open and onOpenChange props to control the drawer state.",
        "source": "drawer/controlled"
      },
      {
        "id": "scrollable",
        "title": "스크롤",
        "description": "",
        "source": "drawer/scrollable"
      },
      {
        "id": "no-drag-area",
        "title": "드래그 제외 영역",
        "description": "Apply the data-no-drag attribute to any element inside the drawer to prevent dragging from starting on it.",
        "source": "drawer/no-drag-area"
      },
      {
        "id": "non-draggable",
        "title": "드래그 차단",
        "description": "Set draggable to false to disable drag-to-dismiss entirely.",
        "source": "drawer/non-draggable"
      },
      {
        "id": "indent-background",
        "title": "배경 축소",
        "description": "Use Drawer.IndentBackground to create a visual indent effect on the page behind the drawer.",
        "source": "drawer/indent-background"
      },
      {
        "id": "multiple-triggers",
        "title": "여러 트리거",
        "description": "Use the value prop on Drawer.Trigger to share a single drawer across multiple trigger elements. The onTriggerValueChange callback fires when a different trigger is activated.",
        "source": "drawer/multiple-triggers"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더 사용",
        "description": "Use the useDrawer hook and Drawer.RootProvider to control the drawer from outside the component tree.",
        "source": "drawer/root-provider"
      }
    ],
    "english": "Drawer"
  },
  {
    "id": "editable",
    "title": "편집 가능 텍스트",
    "description": "표시된 텍스트를 그 자리에서 수정합니다.",
    "url": "https://ark-ui.com/docs/components/editable",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "editable/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the value and onValueChange props to control the editable state.",
        "source": "editable/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the editable is to use the RootProvider component and the useEditable hook. This way you can access the state and methods from outside the component.",
        "source": "editable/root-provider"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access the editable's state with Editable.Context or the useEditableContext hook—great for showing keyboard hints when editing.",
        "source": "editable/context"
      },
      {
        "id": "controls",
        "title": "편집 버튼",
        "description": "In some cases, you might need to use custom controls to toggle the edit and read mode. We use the render prop pattern to provide access to the internal state of the component.",
        "source": "editable/controls"
      },
      {
        "id": "textarea",
        "title": "여러 줄 입력",
        "description": "Use the asChild prop on Editable.Input to render a textarea for multi-line editing.",
        "source": "editable/textarea"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "The Field component helps manage form-related state and accessibility attributes of an editable. It includes handling ARIA labels, helper text, and error text to ensure proper accessibility.",
        "source": "editable/with-field"
      }
    ],
    "english": "Editable"
  },
  {
    "id": "field",
    "title": "필드",
    "description": "입력란과 이름, 도움말, 오류 메시지를 연결합니다.",
    "url": "https://ark-ui.com/docs/components/field",
    "examples": [
      {
        "id": "input",
        "title": "입력창",
        "description": "This example shows how to use the Field component with a standard input field.",
        "source": "field/input"
      },
      {
        "id": "textarea",
        "title": "여러 줄 입력",
        "description": "This example illustrates how to use the Field component with a textarea element.",
        "source": "field/textarea"
      },
      {
        "id": "textarea-autoresize",
        "title": "입력 높이 자동 조절",
        "description": "Pass the autoresize prop to the Textarea component to enable automatic resizing as the user types.",
        "source": "field/textarea-autoresize"
      },
      {
        "id": "select",
        "title": "선택 목록",
        "description": "This example demonstrates how to integrate the Field component with a select dropdown.",
        "source": "field/select"
      },
      {
        "id": "with-field",
        "title": "체크박스",
        "description": "This example demonstrates how to integrate the Field and Checkbox components.",
        "source": "checkbox/with-field"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the field is to use the RootProvider component and the useField hook. This way you can access the state and methods from outside the component.",
        "source": "field/root-provider"
      },
      {
        "id": "custom-control",
        "title": "맞춤 컨트롤",
        "description": "Use the Field.Context or useFieldContext hook to access the internal state of the field.This can help you wire up custom controls with the Field component.",
        "source": "field/custom-control"
      }
    ],
    "english": "Field"
  },
  {
    "id": "fieldset",
    "title": "필드 그룹",
    "description": "관련된 입력 항목을 한 제목 아래에 묶습니다.",
    "url": "https://ark-ui.com/docs/components/fieldset",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "fieldset/basic"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "This example demonstrates how to use the Field component with a standard input field within a Fieldset.",
        "source": "fieldset/with-field"
      },
      {
        "id": "with-checkbox",
        "title": "체크박스",
        "description": "This example shows how to use the Fieldset component with other Ark UI form elements like Checkbox.",
        "source": "fieldset/with-checkbox"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the fieldset is to use the RootProvider component and the useFieldset hook. This way you can access the state and methods from outside the component.",
        "source": "fieldset/root-provider"
      },
      {
        "id": "phone-input",
        "title": "입력과 선택 결합",
        "description": "This example shows how to use the Fieldset component with Field.Input and Select to create a interactive phone input component.",
        "source": "fieldset/phone-input"
      }
    ],
    "english": "Fieldset"
  },
  {
    "id": "file-upload",
    "title": "파일 업로드",
    "description": "파일을 선택하거나 끌어다 놓아 추가합니다.",
    "url": "https://ark-ui.com/docs/components/file-upload",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "file-upload/basic"
      },
      {
        "id": "initial-files",
        "title": "초기 파일",
        "description": "Use the defaultAcceptedFiles prop to set the initial files in the file upload component.",
        "source": "file-upload/initial-files"
      },
      {
        "id": "clear-trigger",
        "title": "지우기 버튼",
        "description": "Use the ClearTrigger to remove all uploaded files at once.",
        "source": "file-upload/clear-trigger"
      },
      {
        "id": "dropzone",
        "title": "파일 놓기 영역",
        "description": "Use the Dropzone to enable drag-and-drop. It exposes a data-dragging attribute for styling.",
        "source": "file-upload/dropzone"
      },
      {
        "id": "directory-upload",
        "title": "폴더 업로드",
        "description": "Use the directory prop to upload entire folders. Access file paths through file.webkitRelativePath.",
        "source": "file-upload/directory-upload"
      },
      {
        "id": "accepted-file-types",
        "title": "허용 파일 형식",
        "description": "Use the accept prop to restrict file types. Accepts MIME types (image/png) or extensions (.pdf).",
        "source": "file-upload/accepted-file-types"
      },
      {
        "id": "error-handling",
        "title": "오류 처리",
        "description": "Set constraints with maxFiles, maxFileSize, minFileSize, and accept. Rejected files include error codes like TOO_MANY_FILES, FILE_INVALID_TYPE, FILE_TOO_LARGE, or FILE_EXISTS.",
        "source": "file-upload/error-handling"
      },
      {
        "id": "transform-files",
        "title": "파일 변환",
        "description": "Use transformFiles to process files before they're added. Useful for image compression, format conversion, or resizing.",
        "source": "file-upload/transform-files"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "Use Field to add helper text and error handling.",
        "source": "file-upload/with-field"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the file upload is to use the RootProvider component and the useFileUpload hook. This way you can access the state and methods from outside the component.",
        "source": "file-upload/root-provider"
      },
      {
        "id": "pasting-files",
        "title": "파일 붙여넣기",
        "description": "Use setClipboardFiles to enable pasting images from the clipboard.",
        "source": "file-upload/pasting-files"
      },
      {
        "id": "media-capture",
        "title": "카메라와 마이크",
        "description": "Use capture to access the device camera. Set to \"environment\" for back camera or \"user\" for front camera.",
        "source": "file-upload/media-capture"
      },
      {
        "id": "rejected-files",
        "title": "거부된 파일",
        "description": "Access rejectedFiles from the context to display validation errors.",
        "source": "file-upload/rejected-files"
      }
    ],
    "english": "File Upload"
  },
  {
    "id": "floating-panel",
    "title": "플로팅 패널",
    "description": "창을 원하는 위치로 옮기고 크기를 조절합니다.",
    "url": "https://ark-ui.com/docs/components/floating-panel",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "floating-panel/basic"
      },
      {
        "id": "controlled-size",
        "title": "크기 제어",
        "description": "To control the size of the floating panel programmatically, you can pass the size onResize prop to the machine.",
        "source": "floating-panel/controlled-size"
      },
      {
        "id": "controlled-position",
        "title": "위치 제어",
        "description": "To control the position of the floating panel programmatically, you can pass the position and onPositionChange prop to the machine.",
        "source": "floating-panel/controlled-position"
      },
      {
        "id": "anchor-position",
        "title": "기준점 지정",
        "description": "Use the getAnchorPosition function to compute the initial position of the floating panel. This function is called when the panel is opened and receives the triggerRect and boundaryRect.",
        "source": "floating-panel/anchor-position"
      },
      {
        "id": "controlled-open",
        "title": "열림 상태",
        "description": "To control the open state of the floating panel programmatically, you can pass the open and onOpenChange prop to the machine.",
        "source": "floating-panel/controlled-open"
      },
      {
        "id": "lazy-mount",
        "title": "지연 마운트",
        "description": "To lazy mount the floating panel, you can pass the lazyMount prop to the machine.",
        "source": "floating-panel/lazy-mount"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "To access the context of the floating panel, you can use the useFloatingPanelContext hook or the FloatingPanel.Context component.",
        "source": "floating-panel/context"
      }
    ],
    "english": "Floating Panel"
  },
  {
    "id": "image-cropper",
    "title": "이미지 자르기",
    "description": "이미지의 일부를 선택해 원하는 비율로 잘라냅니다.",
    "url": "https://ark-ui.com/docs/components/image-cropper",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "Set up a basic image cropper. Drag the handles to resize the selection, or drag inside to pan the image.",
        "source": "image-cropper/basic"
      },
      {
        "id": "aspect-ratio",
        "title": "가로세로 비율",
        "description": "Lock the crop area to a specific aspect ratio. Use the aspectRatio prop—pass a number like 16/9 for widescreen or 1 for square.",
        "source": "image-cropper/aspect-ratio"
      },
      {
        "id": "circle",
        "title": "원형 자르기",
        "description": "Use cropShape=\"circle\" for profile pictures or avatars. The selection becomes a circle instead of a rectangle.",
        "source": "image-cropper/circle"
      },
      {
        "id": "initial-crop",
        "title": "초기 자르기 영역",
        "description": "Start with a pre-defined crop area using the initialCrop prop. Pass an object with x, y, width, and height in pixels.",
        "source": "image-cropper/initial-crop"
      },
      {
        "id": "controlled-zoom",
        "title": "확대 비율 제어",
        "description": "Control zoom programmatically with the zoom and onZoomChange props. Useful when you want external buttons to zoom in and out.",
        "source": "image-cropper/controlled-zoom"
      },
      {
        "id": "zoom-limits",
        "title": "확대 범위 제한",
        "description": "Set minZoom and maxZoom to constrain how far users can zoom. Prevents over-zooming or zooming out past the image bounds.",
        "source": "image-cropper/zoom-limits"
      },
      {
        "id": "rotation",
        "title": "회전",
        "description": "Rotate the image with the rotation and onRotationChange props. Values are in degrees—common increments are 90 or 180.",
        "source": "image-cropper/rotation"
      },
      {
        "id": "flip",
        "title": "뒤집기",
        "description": "Flip the image horizontally or vertically using the flip prop. Pass an object with horizontal and vertical booleans.",
        "source": "image-cropper/flip"
      },
      {
        "id": "min-max-size",
        "title": "최소·최대 크기",
        "description": "Constrain the crop area size with minWidth, minHeight, maxWidth, and maxHeight. Keeps the selection within sensible bounds.",
        "source": "image-cropper/min-max-size"
      },
      {
        "id": "fixed",
        "title": "자르기 영역 고정",
        "description": "Set fixedCropArea to true when the crop area should stay fixed while the image moves underneath. Useful for overlay-style cropping.",
        "source": "image-cropper/fixed"
      },
      {
        "id": "crop-preview",
        "title": "결과 미리보기",
        "description": "Use getCroppedImage() from the context to get the cropped result. Call it with { output: 'dataUrl' } for a base64 string you can use in an img src.",
        "source": "image-cropper/crop-preview"
      },
      {
        "id": "reset",
        "title": "초기화",
        "description": "The context exposes a reset() method that restores the image to its initial state. Handy for an \"undo\" or \"start over\" button.",
        "source": "image-cropper/reset"
      },
      {
        "id": "events",
        "title": "이벤트",
        "description": "Listen to onCropChange and onZoomChange to track crop position and zoom level. Use these to sync with external state or show live previews.",
        "source": "image-cropper/events"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Use ImageCropper.Context to access the cropper API from anywhere inside the root. You get methods like zoomBy, rotateBy, and setZoom.",
        "source": "image-cropper/context"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "Use RootProvider with useImageCropper when you need to control the cropper from outside the component tree. Build custom toolbars or integrate with form state.",
        "source": "image-cropper/root-provider"
      }
    ],
    "english": "Image Cropper"
  },
  {
    "id": "hover-card",
    "title": "호버 카드",
    "description": "대상에 마우스를 올리면 추가 정보를 보여 줍니다.",
    "url": "https://ark-ui.com/docs/components/hover-card",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "hover-card/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "The controlled HoverCard component provides an interface for managing the state of the hover card using the open and onOpenChange props:",
        "source": "hover-card/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the hover card is to use the RootProvider component and the useHoverCard hook. This way you can access the state and methods from outside the component.",
        "source": "hover-card/root-provider"
      },
      {
        "id": "delay",
        "title": "지연",
        "description": "Control the open and close delay of the hover card using the openDelay and closeDelay props:",
        "source": "hover-card/delay"
      },
      {
        "id": "positioning",
        "title": "위치 지정",
        "description": "The HoverCard component can be customized in its placement and distance from the trigger element through the positioning prop:",
        "source": "hover-card/positioning"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access the hover card's state with HoverCard.Context or the useHoverCardContext hook:",
        "source": "hover-card/context"
      },
      {
        "id": "multiple-triggers",
        "title": "여러 트리거",
        "description": "Share a single hover card across multiple trigger elements. Pass a value to each HoverCard.Trigger — the card repositions to the active trigger without closing.",
        "source": "hover-card/multiple-triggers"
      }
    ],
    "english": "Hover Card"
  },
  {
    "id": "listbox",
    "title": "목록 상자",
    "description": "펼쳐진 목록에서 하나 이상의 항목을 고릅니다.",
    "url": "https://ark-ui.com/docs/components/listbox",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "Here's a basic example of the Listbox component.",
        "source": "listbox/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "The Listbox component can be controlled by using the value and onValueChange props. This allows you to manage the selected value externally.",
        "source": "listbox/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the listbox is to use the RootProvider component and the useListbox hook. This way you can access the state and methods from outside the component.",
        "source": "listbox/root-provider"
      },
      {
        "id": "disabled-item",
        "title": "비활성 항목",
        "description": "Listbox items can be disabled using the disabled prop on the collection item.",
        "source": "listbox/disabled-item"
      },
      {
        "id": "multiple",
        "title": "다중 선택",
        "description": "You can set the selectionMode property as multiple to allow the user to select multiple items at a time.",
        "source": "listbox/multiple"
      },
      {
        "id": "group",
        "title": "그룹화",
        "description": "The Listbox component supports grouping items. You can use the groupBy function to group items based on a specific property.",
        "source": "listbox/group"
      },
      {
        "id": "extended-select",
        "title": "범위 확장 선택",
        "description": "The extended selection mode allows users to select multiple items using keyboard modifiers like Cmd (Mac) or Ctrl (Windows/Linux).",
        "source": "listbox/extended-select"
      },
      {
        "id": "horizontal",
        "title": "가로",
        "description": "Use the orientation prop to display the listbox items horizontally.",
        "source": "listbox/horizontal"
      },
      {
        "id": "grid",
        "title": "격자 배치",
        "description": "Use createGridCollection to display items in a grid layout with keyboard navigation support.",
        "source": "listbox/grid"
      },
      {
        "id": "filtering",
        "title": "필터링",
        "description": "Use useListCollection with the filter function to enable filtering of items.",
        "source": "listbox/filtering"
      },
      {
        "id": "select-all",
        "title": "전체 선택",
        "description": "Use useListboxContext to implement a \"Select All\" functionality that allows users to select or deselect all items at once.",
        "source": "listbox/select-all"
      },
      {
        "id": "value-text",
        "title": "값 텍스트",
        "description": "Use Listbox.ValueText to display the selected values as a comma-separated string.",
        "source": "listbox/value-text"
      }
    ],
    "english": "Listbox"
  },
  {
    "id": "marquee",
    "title": "흐르는 텍스트",
    "description": "텍스트나 이미지를 한 방향으로 계속 흘려보냅니다.",
    "url": "https://ark-ui.com/docs/components/marquee",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "marquee/basic"
      },
      {
        "id": "auto-fill",
        "title": "자동 채우기",
        "description": "Use the autoFill prop to automatically duplicate content to fill the viewport. The spacing prop controls the gap between duplicated content instances:",
        "source": "marquee/auto-fill"
      },
      {
        "id": "reverse",
        "title": "역방향",
        "description": "Set the reverse prop to reverse the scroll direction:",
        "source": "marquee/reverse"
      },
      {
        "id": "vertical",
        "title": "세로",
        "description": "Set side=\"bottom\" (or side=\"top\") to create a vertical marquee:",
        "source": "marquee/vertical"
      },
      {
        "id": "speed",
        "title": "속도",
        "description": "Control the animation speed using the speed prop, which accepts values in pixels per second:",
        "source": "marquee/speed"
      },
      {
        "id": "pause-on-interaction",
        "title": "조작 중 일시 정지",
        "description": "Enable pauseOnInteraction to pause the marquee when users hover or focus on it, improving accessibility:",
        "source": "marquee/pause-on-interaction"
      },
      {
        "id": "programmatic-control",
        "title": "프로그래밍 방식 제어",
        "description": "Use the useMarquee hook with Marquee.RootProvider to access the marquee API and control playback programmatically:",
        "source": "marquee/programmatic-control"
      },
      {
        "id": "finite-loops",
        "title": "반복 횟수",
        "description": "Set the loopCount prop to run the marquee a specific number of times. Use onLoopComplete to track each loop iteration and onComplete to know when all loops finish:",
        "source": "marquee/finite-loops"
      },
      {
        "id": "with-edges",
        "title": "가장자리",
        "description": "Add Marquee.Edge components to create fade effects at the start and end of the scrolling area:",
        "source": "marquee/with-edges"
      }
    ],
    "english": "Marquee"
  },
  {
    "id": "menu",
    "title": "메뉴",
    "description": "버튼을 눌러 사용할 수 있는 동작 목록을 엽니다.",
    "url": "https://ark-ui.com/docs/components/menu",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "menu/basic"
      },
      {
        "id": "controlled",
        "title": "항목 선택",
        "description": "Use onSelect to handle item selection. The callback receives the item's id.",
        "source": "menu/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the menu is to use the RootProvider component and the useMenu hook. This way you can access the state and methods from outside the component.",
        "source": "menu/root-provider"
      },
      {
        "id": "group",
        "title": "그룹화",
        "description": "Use Menu.ItemGroup and Menu.ItemGroupLabel to organize related menu items.",
        "source": "menu/group"
      },
      {
        "id": "links",
        "title": "링크",
        "description": "To render menu items as links, use the asChild prop to replace the default element with an anchor tag.",
        "source": "menu/links"
      },
      {
        "id": "checkbox-items",
        "title": "체크박스",
        "description": "To add a checkbox to a menu item, use the Menu.Checkbox component.",
        "source": "menu/checkbox-items"
      },
      {
        "id": "radio-items",
        "title": "라디오 그룹",
        "description": "To group radio option items, use the Menu.RadioGroup component.",
        "source": "menu/radio-items"
      },
      {
        "id": "context",
        "title": "상황별 메뉴",
        "description": "To show the menu when a trigger element is right-clicked, use the Menu.ContextTrigger component. Context menus are also opened during a long-press of roughly 700ms when the pointer is pen or touch.",
        "source": "menu/context"
      },
      {
        "id": "nested",
        "title": "중첩",
        "description": "To show a nested menu, render another Menu component and use the Menu.TriggerItem component to open the submenu.",
        "source": "menu/nested"
      },
      {
        "id": "menu-in-dialog",
        "title": "대화상자 안의 메뉴",
        "description": "When rendering a menu inside a dialog, use lazyMount and unmountOnExit to ensure proper cleanup when the dialog closes.",
        "source": "menu/menu-in-dialog"
      },
      {
        "id": "menu-item-dialog",
        "title": "메뉴에서 대화상자 열기",
        "description": "Open a confirmation dialog from a menu item. This pattern is useful for destructive actions like delete that require user confirmation.",
        "source": "menu/menu-item-dialog"
      },
      {
        "id": "multiple-triggers",
        "title": "여러 트리거",
        "description": "Share a single menu across multiple trigger elements. Pass a value to each Menu.Trigger — the menu repositions to whichever trigger is activated.",
        "source": "menu/multiple-triggers"
      }
    ],
    "english": "Menu"
  },
  {
    "id": "navigation-menu",
    "title": "탐색 메뉴",
    "description": "분류별로 링크를 묶어 원하는 화면으로 이동합니다.",
    "url": "https://ark-ui.com/docs/components/navigation-menu",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "navigation-menu/basic"
      },
      {
        "id": "viewport",
        "title": "표시 영역",
        "description": "Render NavigationMenu.Viewport to share one animated panel across menu items. The viewport resizes as you move between triggers.",
        "source": "navigation-menu/viewport"
      },
      {
        "id": "current-link",
        "title": "현재 링크",
        "description": "Pass the current prop to the link that represents the page the user is on. It renders aria-current=\"page\" for assistive technology and a data-current attribute for styling.",
        "source": "navigation-menu/current-link"
      },
      {
        "id": "vertical",
        "title": "세로",
        "description": "Set orientation=\"vertical\" on the root to build sidebar-style navigation. Panels open to the side, and the keyboard model adapts: ArrowUp and ArrowDown move between triggers, ArrowRight enters the open panel.",
        "source": "navigation-menu/vertical"
      },
      {
        "id": "indicator",
        "title": "표시기",
        "description": "Render NavigationMenu.Indicator inside the list to highlight the active trigger, tab-style. The machine exposes --trigger-x and --trigger-width CSS variables, so the indicator slides between triggers with a plain CSS transition. For a static per-item marker, use NavigationMenu.ItemIndicator instead.",
        "source": "navigation-menu/indicator"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the value and onValueChange props to control the active menu item.",
        "source": "navigation-menu/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the navigation menu is to use the RootProvider component and the useNavigationMenu hook. This way you can access the state and methods from outside the component.",
        "source": "navigation-menu/root-provider"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access the navigation menu's state with NavigationMenu.Context or the useNavigationMenuContext hook:",
        "source": "navigation-menu/context"
      }
    ],
    "english": "Navigation Menu"
  },
  {
    "id": "number-input",
    "title": "숫자 입력",
    "description": "숫자를 입력하거나 버튼으로 값을 조절합니다.",
    "url": "https://ark-ui.com/docs/components/number-input",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "number-input/basic"
      },
      {
        "id": "min-max",
        "title": "최솟값과 최댓값",
        "description": "Pass the min prop or max prop to set an upper and lower limit for the input. By default, the input will restrict the value to stay within the specified range.",
        "source": "number-input/min-max"
      },
      {
        "id": "fraction-digits",
        "title": "소수점 정밀도",
        "description": "In some cases, you might need the value to be rounded to specific decimal points. Set the formatOptions and provide Intl.NumberFormatOptions such as maximumFractionDigits or minimumFractionDigits.",
        "source": "number-input/fraction-digits"
      },
      {
        "id": "scrubber",
        "title": "드래그로 조절",
        "description": "The NumberInput supports the scrubber interaction pattern. To use this pattern, render the NumberInput.Scrubber component. It uses the Pointer lock API and tracks the pointer movement. It also renders a virtual cursor which mimics the real cursor's pointer.",
        "source": "number-input/scrubber"
      },
      {
        "id": "mouse-wheel",
        "title": "마우스 휠",
        "description": "The NumberInput exposes a way to increment/decrement the value using the mouse wheel event. To activate this, set the allowMouseWheel prop to true.",
        "source": "number-input/mouse-wheel"
      },
      {
        "id": "formatting",
        "title": "숫자 형식",
        "description": "To apply custom formatting to the input's value, set the formatOptions and provide Intl.NumberFormatOptions such as style and currency.",
        "source": "number-input/formatting"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "The Field component helps manage form-related state and accessibility attributes of a number input. It includes handling ARIA labels, helper text, and error text to ensure proper accessibility.",
        "source": "number-input/with-field"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the number input is to use the RootProvider component and the useNumberInput hook. This way you can access the state and methods from outside the component.",
        "source": "number-input/root-provider"
      }
    ],
    "english": "Number Input"
  },
  {
    "id": "pagination",
    "title": "페이지네이션",
    "description": "여러 페이지로 나뉜 목록을 앞뒤로 이동합니다.",
    "url": "https://ark-ui.com/docs/components/pagination",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "pagination/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "To create a controlled Pagination component, manage the state of the current page using the page prop and update it when the onPageChange event handler is called:",
        "source": "pagination/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the pagination is to use the RootProvider component and the usePagination hook. This way you can access the state and methods from outside the component.",
        "source": "pagination/root-provider"
      },
      {
        "id": "customized",
        "title": "사용자 지정",
        "description": "You can customize the Pagination component by setting various props such as dir, pageSize, siblingCount, and translations. Here's an example of a customized Pagination:",
        "source": "pagination/customized"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access pagination state and methods with Pagination.Context or the usePaginationContext hook. You get methods like setPage, setPageSize, goToNextPage, goToPrevPage, goToFirstPage, goToLastPage, as well as properties like totalPages and pageRange.",
        "source": "pagination/context"
      },
      {
        "id": "data-slicing",
        "title": "페이지별 데이터",
        "description": "Use the slice() method to paginate actual data arrays. This method automatically slices your data based on the current page and page size.",
        "source": "pagination/data-slicing"
      },
      {
        "id": "page-range",
        "title": "페이지 범위",
        "description": "Display the current page range information using the pageRange property. This shows which items are currently visible (e.g., \"Showing 1-10 of 100 results\").",
        "source": "pagination/page-range"
      },
      {
        "id": "page-size-control",
        "title": "페이지 크기",
        "description": "Control the number of items per page dynamically using setPageSize(). This example shows how to integrate a native select element to change the page size. > Note: For uncontrolled behavior, use defaultPageSize to set the initial value. For controlled behavior, use > pageSize and onPageSizeChange to programmatically manage the page size.",
        "source": "pagination/page-size-control"
      },
      {
        "id": "link",
        "title": "링크",
        "description": "Set type=\"link\" and supply getPageUrl to paginate with real navigation, which crawlers can follow and users can open in a new tab. The items and the triggers render as anchors carrying the generated href, so no other change is needed:",
        "source": "pagination/link"
      }
    ],
    "english": "Pagination"
  },
  {
    "id": "password-input",
    "title": "비밀번호 입력",
    "description": "비밀번호를 가리거나 표시하며 입력합니다.",
    "url": "https://ark-ui.com/docs/components/password-input",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "password-input/basic"
      },
      {
        "id": "autocomplete",
        "title": "자동 완성",
        "description": "Use the autoComplete prop to manage autocompletion in the input. - new-password — The user is creating a new password. - current-password — The user is entering an existing password.",
        "source": "password-input/autocomplete"
      },
      {
        "id": "controlled-visibility",
        "title": "표시 상태 제어",
        "description": "Use the visible and onVisibilityChange props to control the visibility of the password input.",
        "source": "password-input/controlled-visibility"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the password input is to use the RootProvider component and the usePasswordInput hook. This way you can access the state and methods from outside the component.",
        "source": "password-input/root-provider"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "Here's an example of how to use the PasswordInput component with the Field component.",
        "source": "password-input/with-field"
      },
      {
        "id": "ignore-password-manager",
        "title": "비밀번호 관리 도구",
        "description": "Use the ignorePasswordManager prop to ignore password managers like 1Password, LastPass, etc. This is useful for non-login scenarios (e.g., \"api keys\", \"secure notes\", \"temporary passwords\") > Currently, this only works for 1Password, LastPass, Bitwarden, Dashlane, and Proton Pass.",
        "source": "password-input/ignore-password-manager"
      },
      {
        "id": "strength-meter",
        "title": "보안 강도",
        "description": "Combine the PasswordInput with a password strength library to show visual feedback about password strength. This example uses the check-password-strength package to provide real-time strength validation.",
        "source": "password-input/strength-meter"
      },
      {
        "id": "with-validation",
        "title": "유효성 검사",
        "description": "Combine with custom validation logic to show real-time feedback. Use the invalid prop to indicate validation errors.",
        "source": "password-input/with-validation"
      }
    ],
    "english": "Password Input"
  },
  {
    "id": "pin-input",
    "title": "PIN 입력",
    "description": "인증번호를 한 자리씩 나누어 입력합니다.",
    "url": "https://ark-ui.com/docs/components/pin-input",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "pin-input/basic"
      },
      {
        "id": "custom-placeholder",
        "title": "입력 안내",
        "description": "To customize the default pin input placeholder ○ for each input, pass the placeholder prop and set it to your desired value.",
        "source": "pin-input/custom-placeholder"
      },
      {
        "id": "blur-on-complete",
        "title": "입력 완료 시 포커스 해제",
        "description": "By default, the last input maintains focus when filled, and we invoke the onValueComplete callback. To blur the last input when the user completes the input, set the prop blurOnComplete to true.",
        "source": "pin-input/blur-on-complete"
      },
      {
        "id": "otp-mode",
        "title": "일회용 비밀번호",
        "description": "To trigger smartphone OTP auto-suggestion, it is recommended to set the autocomplete attribute to \"one-time-code\". The pin input component provides support for this automatically when you set the otp prop to true.",
        "source": "pin-input/otp-mode"
      },
      {
        "id": "mask",
        "title": "입력값 가리기",
        "description": "When collecting private or sensitive information using the pin input, you might need to mask the value entered, similar to . Pass the mask prop to true.",
        "source": "pin-input/mask"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "The Field component helps manage form-related state and accessibility attributes of a pin input. It includes handling ARIA labels, helper text, and error text to ensure proper accessibility.",
        "source": "pin-input/with-field"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the pin input is to use the RootProvider component and the usePinInput hook. This way you can access the state and methods from outside the component.",
        "source": "pin-input/root-provider"
      }
    ],
    "english": "Pin Input"
  },
  {
    "id": "popover",
    "title": "팝오버",
    "description": "버튼 옆에 작은 창을 열어 정보나 동작을 제공합니다.",
    "url": "https://ark-ui.com/docs/components/popover",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "popover/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the open and onOpenChange props to control the open state of the popover.",
        "source": "popover/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the popover is to use the RootProvider component and the usePopover hook. This way you can access the state and methods from outside the component.",
        "source": "popover/root-provider"
      },
      {
        "id": "arrow",
        "title": "화살표",
        "description": "Use Popover.Arrow and Popover.ArrowTip to render an arrow pointing to the trigger.",
        "source": "popover/arrow"
      },
      {
        "id": "positioning",
        "title": "배치",
        "description": "To change the placement of the popover, set the positioning prop. By default it only flips to the opposite side when there isn't room. Pass a list of placements to positioning.flip to choose the fallbacks, so it can move above or below instead.",
        "source": "popover/positioning"
      },
      {
        "id": "close-behavior",
        "title": "닫기 동작",
        "description": "The popover is designed to close on blur and when the esc key is pressed. - To prevent it from closing on blur (clicking or focusing outside), pass the closeOnInteractOutside prop and set it to false. - To prevent it from closing when the esc key is pressed, pass the closeOnEsc prop and set it to false.",
        "source": "popover/close-behavior"
      },
      {
        "id": "modal",
        "title": "배경 조작 설정",
        "description": "In some cases, you might want the popover to be modal. This means that it'll: - trap focus within its content - block scrolling on the body - disable pointer interactions outside the popover - hide content behind the popover from screen readers To make the popover modal, set the modal prop to true. When modal={true}, we set the portalled attribute to true as well.",
        "source": "popover/modal"
      },
      {
        "id": "anchor",
        "title": "기준 요소",
        "description": "Use Popover.Anchor to position the popover relative to a different element than the trigger.",
        "source": "popover/anchor"
      },
      {
        "id": "same-width",
        "title": "같은 너비",
        "description": "Use positioning.sameWidth to make the popover match the width of its trigger element.",
        "source": "popover/same-width"
      },
      {
        "id": "with-dialog",
        "title": "대화상자와 함께 사용",
        "description": "When rendering a popover inside a dialog, you have two options for proper layering: 1. Keep the Portal with lazyMount and unmountOnExit - This ensures the popover is properly unmounted when the dialog closes, preventing stale DOM nodes. 2. Remove the Portal - Render the popover inline within the dialog content. This works well but may have z-index considerations.",
        "source": "popover/with-dialog"
      },
      {
        "id": "nested",
        "title": "중첩",
        "description": "Popovers can be nested within each other. Each nested popover maintains its own open state and positioning.",
        "source": "popover/nested"
      },
      {
        "id": "multiple-triggers",
        "title": "여러 트리거",
        "description": "Share a single popover across multiple trigger elements. Pass a value to each Popover.Trigger — the popover repositions to whichever trigger is activated without closing.",
        "source": "popover/multiple-triggers"
      }
    ],
    "english": "Popover"
  },
  {
    "id": "progress-circular",
    "title": "원형 진행률",
    "description": "작업의 진행 정도를 원으로 표시합니다.",
    "url": "https://ark-ui.com/docs/components/progress-circular",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "progress-circular/basic"
      },
      {
        "id": "min-max",
        "title": "최솟값과 최댓값",
        "description": "By default, the maximum is 100. If that's not what you want, you can easily specify a different bound by changing the value of the max prop. You can do the same with the minimum value by setting the min prop. For example, to show the user a progress from 10 to 30, you can use:",
        "source": "progress-circular/min-max"
      },
      {
        "id": "indeterminate",
        "title": "일부 선택",
        "description": "The progress component is determinate by default, with the value and max set to 50 and 100 respectively. To render an indeterminate progress, you will have to set the value to null.",
        "source": "progress-circular/indeterminate"
      },
      {
        "id": "with-label",
        "title": "레이블",
        "description": "Add a label to provide additional context for the progress indicator.",
        "source": "progress-circular/with-label"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the progress is to use the RootProvider component and the useProgress hook. This way you can access the state and methods from outside the component.",
        "source": "progress-circular/root-provider"
      }
    ],
    "english": "Progress - Circular"
  },
  {
    "id": "progress-linear",
    "title": "선형 진행률",
    "description": "작업의 진행 정도를 가로 막대로 표시합니다.",
    "url": "https://ark-ui.com/docs/components/progress-linear",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "progress-linear/basic"
      },
      {
        "id": "min-max",
        "title": "최솟값과 최댓값",
        "description": "By default, the maximum is 100. If that's not what you want, you can easily specify a different bound by changing the value of the max prop. You can do the same with the minimum value by setting the min prop. For example, to show the user a progress from 10 to 30, you can use:",
        "source": "progress-linear/min-max"
      },
      {
        "id": "indeterminate",
        "title": "일부 선택",
        "description": "The progress component is determinate by default, with the value and max set to 50 and 100 respectively. To render an indeterminate progress, you will have to set the value to null.",
        "source": "progress-linear/indeterminate"
      },
      {
        "id": "value-text",
        "title": "값 텍스트",
        "description": "Progress bars can only be interpreted by sighted users. To include a text description to support assistive technologies like screen readers, use the value part in translations.",
        "source": "progress-linear/value-text"
      },
      {
        "id": "vertical",
        "title": "방향",
        "description": "By default, the progress is assumed to be horizontal. To change the orientation to vertical, set the orientation property in the machine's context to vertical. > Don't forget to change the styles of the vertical progress by specifying its height",
        "source": "progress-linear/vertical"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the progress is to use the RootProvider component and the useProgress hook. This way you can access the state and methods from outside the component.",
        "source": "progress-linear/root-provider"
      }
    ],
    "english": "Progress - Linear"
  },
  {
    "id": "qr-code",
    "title": "QR 코드",
    "description": "주소나 텍스트를 카메라로 읽을 수 있는 코드로 바꿉니다.",
    "url": "https://ark-ui.com/docs/components/qr-code",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "qr-code/basic"
      },
      {
        "id": "overlay",
        "title": "이미지 겹치기",
        "description": "You can also add a logo or overlay to the QR code. This is useful when you want to brand the QR code.",
        "source": "qr-code/overlay"
      },
      {
        "id": "error-correction",
        "title": "오류 복원",
        "description": "In cases where the link is too long or the logo overlay covers a significant area, the error correction level can be increased. Use the encoding.ecc or encoding.boostEcc property to set the error correction level: - L: Allows recovery of up to 7% data loss (default) - M: Allows recovery of up to 15% data loss - Q: Allows recovery of up to 25% data loss - H: Allows recovery of up to 30% data loss",
        "source": "qr-code/error-correction"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the QR code is to use the RootProvider component and the useQrCode hook. This way you can access the state and methods from outside the component.",
        "source": "qr-code/root-provider"
      },
      {
        "id": "download",
        "title": "다운로드",
        "description": "Use the QrCode.DownloadTrigger component to allow users to download the QR code as an image. Specify the fileName and mimeType props for the downloaded file.",
        "source": "qr-code/download"
      }
    ],
    "english": "QR Code"
  },
  {
    "id": "radio-group",
    "title": "라디오 그룹",
    "description": "여러 항목 중 하나만 선택합니다.",
    "url": "https://ark-ui.com/docs/components/radio-group",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "radio-group/basic"
      },
      {
        "id": "initial-value",
        "title": "초기값",
        "description": "To set the radio group's initial value, set the defaultValue prop to the value of the radio item to be selected by default.",
        "source": "radio-group/initial-value"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "For a controlled Radio Group, the state is managed using the value prop, and updates when the onValueChange event handler is called:",
        "source": "radio-group/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the radio group is to use the RootProvider component and the useRadioGroup hook. This way you can access the state and methods from outside the component.",
        "source": "radio-group/root-provider"
      },
      {
        "id": "disabled",
        "title": "비활성",
        "description": "To make a radio group disabled, set the disabled prop to true.",
        "source": "radio-group/disabled"
      }
    ],
    "english": "Radio Group"
  },
  {
    "id": "rating-group",
    "title": "별점",
    "description": "별을 눌러 만족도나 평점을 입력합니다.",
    "url": "https://ark-ui.com/docs/components/rating-group",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "rating-group/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "When using the RatingGroup component, you can use the value and onValueChange props to control the state.",
        "source": "rating-group/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the rating group is to use the RootProvider component and the useRatingGroup hook. This way you can access the state and methods from outside the component.",
        "source": "rating-group/root-provider"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "The Field component helps manage form-related state and accessibility attributes of a rating group. It includes handling ARIA labels, helper text, and error text to ensure proper accessibility.",
        "source": "rating-group/with-field"
      },
      {
        "id": "half-star",
        "title": "별 반 개 단위",
        "description": "Allow 0.5 value steps by setting the allowHalf prop to true. Ensure to render the correct icon if the half value is set in the Rating components render callback.",
        "source": "rating-group/half-star"
      },
      {
        "id": "form-usage",
        "title": "폼 연동",
        "description": "To use the rating group within forms, pass the prop name. It will render a hidden input and ensure the value changes get propagated to the form correctly.",
        "source": "rating-group/form-usage"
      },
      {
        "id": "disabled",
        "title": "비활성",
        "description": "To make the rating group disabled, set the disabled prop to true.",
        "source": "rating-group/disabled"
      }
    ],
    "english": "Rating Group"
  },
  {
    "id": "scroll-area",
    "title": "스크롤 영역",
    "description": "정해진 영역 안에서 긴 내용을 스크롤합니다.",
    "url": "https://ark-ui.com/docs/components/scroll-area",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "Create a basic scrollable area with custom scrollbar.",
        "source": "scroll-area/basic"
      },
      {
        "id": "horizontal",
        "title": "가로",
        "description": "Configure the scroll area for horizontal scrolling only.",
        "source": "scroll-area/horizontal"
      },
      {
        "id": "both-directions",
        "title": "양방향 스크롤",
        "description": "Enable scrolling in both horizontal and vertical directions.",
        "source": "scroll-area/both-directions"
      },
      {
        "id": "nested",
        "title": "중첩",
        "description": "Scroll areas can be nested within each other for complex layouts.",
        "source": "scroll-area/nested"
      }
    ],
    "english": "Scroll Area"
  },
  {
    "id": "segment-group",
    "title": "세그먼트 그룹",
    "description": "나란히 놓인 버튼 중 한 가지 옵션을 선택합니다.",
    "url": "https://ark-ui.com/docs/components/segment-group",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "segment-group/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "To create a controlled SegmentGroup component, manage the current selected segment using the value prop and update it when the onValueChange event handler is called:",
        "source": "segment-group/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the segment group is to use the RootProvider component and the useSegmentGroup hook. This way you can access the state and methods from outside the component.",
        "source": "segment-group/root-provider"
      },
      {
        "id": "disabled",
        "title": "비활성",
        "description": "To disable a segment, simply pass the disabled prop to the SegmentGroup.Item component:",
        "source": "segment-group/disabled"
      }
    ],
    "english": "Segment Group"
  },
  {
    "id": "select",
    "title": "선택 목록",
    "description": "목록을 열어 원하는 항목을 선택합니다.",
    "url": "https://ark-ui.com/docs/components/select",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "select/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the value and onValueChange props to control the selected items.",
        "source": "select/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the select is to use the RootProvider component and the useSelect hook. This way you can access the state and methods from outside the component.",
        "source": "select/root-provider"
      },
      {
        "id": "multiple",
        "title": "다중 선택",
        "description": "To enable multiple item selection:",
        "source": "select/multiple"
      },
      {
        "id": "grouping",
        "title": "그룹화",
        "description": "Grouping related options can be useful for organizing options into categories. - Use the groupBy prop to configure the grouping of the items. - Use the collection.group() method to get the grouped items. - Use the Select.ItemGroup and Select.ItemGroupLabel components to render the grouped items.",
        "source": "select/grouping"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "Use Field to manage form state, ARIA labels, helper text, and error text.",
        "source": "select/with-field"
      },
      {
        "id": "form-library",
        "title": "폼에서 사용",
        "description": "Here's an example of integrating the Select component with a form library.",
        "source": "select/form-library"
      },
      {
        "id": "async",
        "title": "비동기 불러오기",
        "description": "Here's an example of how to load the items asynchronously when the select is opened.",
        "source": "select/async"
      },
      {
        "id": "lazy-mount",
        "title": "지연 마운트",
        "description": "Use lazyMount and unmountOnExit to control when content is mounted, improving performance.",
        "source": "select/lazy-mount"
      },
      {
        "id": "select-on-highlight",
        "title": "강조한 항목 선택",
        "description": "Here's an example of automatically selecting items when they are highlighted (hovered or navigated to with keyboard).",
        "source": "select/select-on-highlight"
      },
      {
        "id": "max-selected",
        "title": "최대 선택 수",
        "description": "Here's an example of limiting the number of items that can be selected in a multiple select.",
        "source": "select/max-selected"
      },
      {
        "id": "select-all",
        "title": "전체 선택",
        "description": "Use selectAll() from the select context to select all items at once.",
        "source": "select/select-all"
      },
      {
        "id": "overflow",
        "title": "넘치는 항목 처리",
        "description": "For selects with many items, use positioning.fitViewport to ensure the dropdown fits within the viewport. Combine with a max-height on the content to enable scrolling.",
        "source": "select/overflow"
      }
    ],
    "english": "Select"
  },
  {
    "id": "signature-pad",
    "title": "서명 패드",
    "description": "마우스나 손가락으로 직접 서명합니다.",
    "url": "https://ark-ui.com/docs/components/signature-pad",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "signature-pad/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the paths prop with onDraw (React/Solid), v-model:paths (Vue), or bind:paths (Svelte) to control the signature pad externally. The example tracks the path count and can clear the signature from outside the component.",
        "source": "signature-pad/controlled"
      },
      {
        "id": "image-preview",
        "title": "이미지 미리보기",
        "description": "After the user draws a signature, you can display a preview of the signature as an image. This is useful when you want to show the user a preview of the signature before saving it.",
        "source": "signature-pad/image-preview"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "The Field component helps manage form-related state and accessibility attributes of a signature pad. It includes handling ARIA labels, helper text, and error text to ensure proper accessibility.",
        "source": "signature-pad/with-field"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the signature pad is to use the RootProvider component and the useSignaturePad hook. This way you can access the state and methods from outside the component.",
        "source": "signature-pad/root-provider"
      }
    ],
    "english": "Signature Pad"
  },
  {
    "id": "slider",
    "title": "슬라이더",
    "description": "손잡이를 움직여 값이나 범위를 조절합니다.",
    "url": "https://ark-ui.com/docs/components/slider",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "slider/basic"
      },
      {
        "id": "range",
        "title": "범위",
        "description": "You can add multiple thumbs to the slider by adding multiple Slider.Thumb",
        "source": "slider/range"
      },
      {
        "id": "with-marks",
        "title": "눈금",
        "description": "You can add marks to the slider track by using the Slider.MarkerGroup and Slider.Marker components. Position the Slider.Marker components relative to the track by providing the value prop.",
        "source": "slider/with-marks"
      },
      {
        "id": "min-max",
        "title": "최솟값과 최댓값",
        "description": "By default, the minimum is 0 and the maximum is 100. If that's not what you want, you can easily specify different bounds by changing the values of the min and/or max props. For example, to ask the user for a value between -10 and 10, you can use:",
        "source": "slider/min-max"
      },
      {
        "id": "step",
        "title": "단위",
        "description": "By default, the granularity, is 1, meaning that the value is always an integer. You can change the step attribute to control the granularity. For example, If you need a value between 5 and 10, accurate to two decimal places, you should set the value of step to 0.01:",
        "source": "slider/step"
      },
      {
        "id": "on-event",
        "title": "변경 이벤트",
        "description": "When the slider value changes, the onValueChange and onValueChangeEnd callbacks are invoked. You can use this to set up custom behaviors in your app.",
        "source": "slider/on-event"
      },
      {
        "id": "vertical",
        "title": "방향",
        "description": "By default, the slider is assumed to be horizontal. To change the orientation to vertical, set the orientation property in the machine's context to vertical. In this mode, the slider will use the arrow up and down keys to increment/decrement its value. > Don't forget to change the styles of the vertical slider by specifying its height",
        "source": "slider/vertical"
      },
      {
        "id": "center-origin",
        "title": "시작점",
        "description": "By default, the slider's origin is at the start of the track. To change the origin to the center of the track, set the origin prop to center.",
        "source": "slider/center-origin"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the slider is to use the RootProvider component and the useSlider hook. This way you can access the state and methods from outside the component.",
        "source": "slider/root-provider"
      },
      {
        "id": "dragging-indicator",
        "title": "드래그 표시",
        "description": "Use the Slider.DraggingIndicator component inside Slider.Thumb to show a visual indicator while the thumb is being dragged.",
        "source": "slider/dragging-indicator"
      },
      {
        "id": "thumb-overlap",
        "title": "손잡이 겹치기",
        "description": "Use the minStepsBetweenThumbs prop to prevent range slider thumbs from overlapping. This ensures a minimum gap between thumbs, which is useful for price range filters and similar use cases.",
        "source": "slider/thumb-overlap"
      },
      {
        "id": "thumb-collision",
        "title": "손잡이 충돌",
        "description": "Use the thumbCollisionBehavior prop to control how thumbs behave when they collide during pointer interactions. Supported values are push (default), swap, and none.",
        "source": "slider/thumb-collision"
      }
    ],
    "english": "Slider"
  },
  {
    "id": "splitter",
    "title": "분할 패널",
    "description": "경계선을 드래그해 패널의 크기를 조절합니다.",
    "url": "https://ark-ui.com/docs/components/splitter",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "splitter/basic"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access the splitter's API with Splitter.Context or the useSplitterContext hook. This lets you resize panels programmatically:",
        "source": "splitter/context"
      },
      {
        "id": "vertical",
        "title": "세로",
        "description": "By default, the Splitter component is horizontal. If you need a vertical splitter, use the orientation prop:",
        "source": "splitter/vertical"
      },
      {
        "id": "collapsible",
        "title": "접을 수 있는 패널",
        "description": "To make a panel collapsible, set the collapsible prop to true on the panel you want to make collapsible. Additionally, you can use the collapsedSize prop to set the size of the panel when it's collapsed. > This can be useful for building sidebar layouts.",
        "source": "splitter/collapsible"
      },
      {
        "id": "multiple-panels",
        "title": "여러 패널",
        "description": "Here's an example of how to use the Splitter component with multiple panels.",
        "source": "splitter/multiple-panels"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the splitter is to use the RootProvider component and the useSplitter hook. This way you can access the state and methods from outside the component.",
        "source": "splitter/root-provider"
      },
      {
        "id": "resize-indicator",
        "title": "크기 조절 표시",
        "description": "Use the Splitter.ResizeTriggerIndicator component to show a visual indicator on the resize handle.",
        "source": "splitter/resize-indicator"
      },
      {
        "id": "dynamic-collapsible",
        "title": "동적 접기",
        "description": "Use the collapsePanel() and expandPanel() methods to programmatically control panel collapse based on viewport size. This is useful for responsive sidebar layouts that collapse on smaller screens.",
        "source": "splitter/dynamic-collapsible"
      },
      {
        "id": "nested",
        "title": "중첩",
        "description": "Nest splitters to build grid-like layouts. Use Splitter.createRegistry() to create a shared registry between splitter instances — this enables multi-drag at intersection points where horizontal and vertical splitters meet.",
        "source": "splitter/nested"
      }
    ],
    "english": "Splitter"
  },
  {
    "id": "steps",
    "title": "단계",
    "description": "여러 단계로 나뉜 작업에서 현재 위치를 보여 줍니다.",
    "url": "https://ark-ui.com/docs/components/steps",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "Here's a basic example of the Steps component.",
        "source": "steps/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Using the RootProvider component, you can control the active step by using the step prop and handling the onStepChange event.",
        "source": "steps/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the steps is to use the RootProvider component and the useSteps hook. This way you can access the state and methods from outside the component.",
        "source": "steps/root-provider"
      },
      {
        "id": "vertical",
        "title": "세로",
        "description": "Use the orientation prop to display the steps vertically.",
        "source": "steps/vertical"
      }
    ],
    "english": "Steps"
  },
  {
    "id": "switch",
    "title": "스위치",
    "description": "설정을 바로 켜거나 끕니다.",
    "url": "https://ark-ui.com/docs/components/switch",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "switch/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "For a controlled Switch component, the state of the toggle is managed using the checked prop, and updates when the onCheckedChange event handler is called:",
        "source": "switch/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the switch is to use the RootProvider component and the useSwitch hook. This way you can access the state and methods from outside the component.",
        "source": "switch/root-provider"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "The Field component helps manage form-related state and accessibility attributes of a switch. It includes handling ARIA labels, helper text, and error text to ensure proper accessibility.",
        "source": "switch/with-field"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access the switch's state with Switch.Context or the useSwitchContext hook. This lets you customize the component based on its current state:",
        "source": "switch/context"
      }
    ],
    "english": "Switch"
  },
  {
    "id": "tabs",
    "title": "탭",
    "description": "탭을 선택해 같은 영역에서 다른 내용을 확인합니다.",
    "url": "https://ark-ui.com/docs/components/tabs",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "tabs/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "To create a controlled Tabs component, manage the current selected tab using the value prop and update it when the onValueChange event handler is called:",
        "source": "tabs/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the tabs is to use the RootProvider component and the useTabs hook. This way you can access the state and methods from outside the component.",
        "source": "tabs/root-provider"
      },
      {
        "id": "indicator",
        "title": "표시기",
        "description": "To provide a visual cue for the selected tab, use the Tabs.Indicator component:",
        "source": "tabs/indicator"
      },
      {
        "id": "disabled-tab",
        "title": "비활성",
        "description": "To disable a tab, simply pass the disabled prop to the Tabs.Trigger component:",
        "source": "tabs/disabled-tab"
      },
      {
        "id": "vertical",
        "title": "세로",
        "description": "The default orientation of the tabs is horizontal. To change the orientation, set the orientation prop to vertical.",
        "source": "tabs/vertical"
      },
      {
        "id": "lazy-mount",
        "title": "지연 마운트",
        "description": "Lazy mounting is a feature that allows the content of a tab to be rendered only when the tab is first activated. This is useful for performance optimization, especially when tab content is large or complex. To enable lazy mounting, use the lazyMount prop on the Tabs.Content component. In addition, the unmountOnExit prop can be used in conjunction with lazyMount to unmount the tab content when the tab is deactivated, freeing up resources. The next time the tab is activated, its content will be re-rendered.",
        "source": "tabs/lazy-mount"
      },
      {
        "id": "manual-activation",
        "title": "수동 활성화",
        "description": "By default, the tab can be selected when it receives focus from either the keyboard or pointer interaction. This is called automatic tab activation. In contrast, manual tab activation means the tab is selected with the",
        "source": "tabs/manual-activation"
      },
      {
        "id": "links",
        "title": "링크",
        "description": "Use the asChild prop to render tab triggers as anchor links. This is useful for SEO and allows tabs to work with browser navigation.",
        "source": "tabs/links"
      }
    ],
    "english": "Tabs"
  },
  {
    "id": "tags-input",
    "title": "태그 입력",
    "description": "입력한 단어를 태그로 추가하고 편집합니다.",
    "url": "https://ark-ui.com/docs/components/tags-input",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "tags-input/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the value and onValueChange props to programmatically control the tags input's state. This allows you to manage the tags array externally and respond to changes.",
        "source": "tags-input/controlled"
      },
      {
        "id": "controlled-input-value",
        "title": "입력값 제어",
        "description": "Use the inputValue and onInputValueChange props to control the text input field independently. This is useful for clearing the input or pre-filling it programmatically.",
        "source": "tags-input/controlled-input-value"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the tags input is to use the RootProvider component and the useTagsInput hook. This way you can access the state and methods from outside the component.",
        "source": "tags-input/root-provider"
      },
      {
        "id": "with-field",
        "title": "필드",
        "description": "The Field component helps manage form-related state and accessibility attributes of a tags input. It includes handling ARIA labels, helper text, and error text to ensure proper accessibility.",
        "source": "tags-input/with-field"
      },
      {
        "id": "max-with-overflow",
        "title": "최대 태그 수",
        "description": "To limit the number of tags within the component, you can set the max property to the limit you want. The default value is Infinity. When the tag reaches the limit, new tags cannot be added except the allowOverflow prop is set to true.",
        "source": "tags-input/max-with-overflow"
      },
      {
        "id": "delimiter",
        "title": "구분자 지정",
        "description": "Use the delimiter prop with a regex pattern to specify multiple characters that can separate tags. By default, only the Enter key creates tags.",
        "source": "tags-input/delimiter"
      },
      {
        "id": "disabled",
        "title": "비활성",
        "description": "Use the disabled prop to make the tags input non-interactive. Users won't be able to add, remove, or edit tags.",
        "source": "tags-input/disabled"
      },
      {
        "id": "invalid",
        "title": "유효하지 않음",
        "description": "Use the invalid prop to mark the tags input as invalid for form validation purposes.",
        "source": "tags-input/invalid"
      },
      {
        "id": "max-tag-length",
        "title": "최대 길이",
        "description": "Use the maxLength prop to limit the number of characters allowed per tag. This prevents users from creating overly long tags.",
        "source": "tags-input/max-tag-length"
      },
      {
        "id": "readonly",
        "title": "읽기 전용",
        "description": "Use the readOnly prop to make tags visible but not editable. Users can view tags but cannot add, remove, or modify them.",
        "source": "tags-input/readonly"
      },
      {
        "id": "validation",
        "title": "유효성 검사",
        "description": "Before a tag is added, the validate function is called to determine whether to accept or reject a tag. A common use-case for validating tags is preventing duplicates or validating the data type.",
        "source": "tags-input/validation"
      },
      {
        "id": "blur-behavior",
        "title": "포커스 해제 동작",
        "description": "When the tags input is blurred, you can configure the action the component should take by passing the blurBehavior prop. - add — Adds the tag to the list of tags. - clear — Clears the tags input value.",
        "source": "tags-input/blur-behavior"
      },
      {
        "id": "paste-behavior",
        "title": "붙여넣기 동작",
        "description": "To add a tag when a arbitrary value is pasted in the input element, pass the addOnPaste prop. When a value is pasted, the component will: - check if the value is a valid tag based on the validate option - split the value by the delimiter option passed",
        "source": "tags-input/paste-behavior"
      },
      {
        "id": "disabled-editing",
        "title": "수정 차단",
        "description": "by default the tags can be edited by double-clicking on the tag or focusing on them and pressing",
        "source": "tags-input/disabled-editing"
      },
      {
        "id": "programmatic-control",
        "title": "프로그래밍 방식 제어",
        "description": "Use the useTagsInput hook with RootProvider to access the component's API methods like addValue(), setValue(), and clearValue() for full programmatic control.",
        "source": "tags-input/programmatic-control"
      },
      {
        "id": "sanitize-value",
        "title": "입력값 정리",
        "description": "Use the sanitizeValue prop to normalize tag values before they're added. This runs on every new tag — useful for trimming whitespace, converting to lowercase, or any other formatting you need.",
        "source": "tags-input/sanitize-value"
      },
      {
        "id": "with-combobox",
        "title": "콤보박스",
        "description": "Combine TagsInput with Combobox to create an autocomplete tags input. This pattern uses shared IDs between both components and the asChild prop to compose the inputs together.",
        "source": "tags-input/with-combobox"
      }
    ],
    "english": "Tags Input"
  },
  {
    "id": "timer",
    "title": "타이머",
    "description": "경과 시간이나 남은 시간을 표시합니다.",
    "url": "https://ark-ui.com/docs/components/timer",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "timer/basic"
      },
      {
        "id": "countdown",
        "title": "카운트다운",
        "description": "You can create a countdown timer by setting the countdown prop to true and startMs to the initial time:",
        "source": "timer/countdown"
      },
      {
        "id": "interval",
        "title": "시간 간격",
        "description": "Use the interval prop to control how frequently the timer updates. This is useful for displaying milliseconds:",
        "source": "timer/interval"
      },
      {
        "id": "events",
        "title": "이벤트",
        "description": "The Timer component provides events that you can listen to for various timer-related actions. - The onComplete event is triggered when the timer reaches its target time. - The onTick event is called on each timer update, providing details about the current timer state.",
        "source": "timer/events"
      },
      {
        "id": "pomodoro",
        "title": "집중 타이머",
        "description": "Here's an example of building a pomodoro timer that alternates between work and break sessions:",
        "source": "timer/pomodoro"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the timer is to use the RootProvider component and the useTimer hook. This way you can access the state and methods from outside the component.",
        "source": "timer/root-provider"
      }
    ],
    "english": "Timer"
  },
  {
    "id": "toc",
    "title": "목차",
    "description": "문서의 제목을 따라 원하는 위치로 이동합니다.",
    "url": "https://ark-ui.com/docs/components/toc",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "Pass headings to items, and point scrollEl at the scrollable container so the TOC knows what to track.",
        "source": "toc/basic"
      },
      {
        "id": "nested",
        "title": "중첩 제목",
        "description": "Read depth in your own markup to indent sub-headings. Nothing is indented for you.",
        "source": "toc/nested"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "Use useToc with Toc.RootProvider to reach activeIds from outside the tree, so other parts of your UI can follow the reading position.",
        "source": "toc/root-provider"
      },
      {
        "id": "with-collapsible",
        "title": "접기와 펼치기",
        "description": "Wrap Toc.Nav in a Collapsible to let users hide the navigation. Toc.Context exposes activeItems, here driving a progress ring.",
        "source": "toc/with-collapsible"
      },
      {
        "id": "with-hover",
        "title": "마우스를 올려 표시",
        "description": "Expand the navigation on onMouseEnter and collapse it on onMouseLeave, with a pin toggle to keep it open. > Note: Hover does not exist on touch screens. Pair this with a pin button or a disclosure control so the navigation > stays reachable on mobile.",
        "source": "toc/with-hover"
      },
      {
        "id": "with-indicator",
        "title": "현재 위치 표시",
        "description": "Add Toc.Indicator inside Toc.List for a marker that slides to the active item.",
        "source": "toc/with-indicator"
      },
      {
        "id": "with-rail",
        "title": "세로 안내선",
        "description": "Give each item a small SVG offset by depth. Where neighbouring items sit at different depths, a bezier joins the two positions so the rail steps rather than breaks.",
        "source": "toc/with-rail"
      },
      {
        "id": "with-tree-view",
        "title": "트리 뷰로 표시",
        "description": "Pair Toc.Root with TreeView for hierarchical navigation. onActiveChange expands the branch holding the active heading.",
        "source": "toc/with-tree-view"
      }
    ],
    "english": "Table of Contents"
  },
  {
    "id": "toast",
    "title": "토스트",
    "description": "작업 결과를 잠시 알리고 자동으로 사라집니다.",
    "url": "https://ark-ui.com/docs/components/toast",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "toast/basic"
      },
      {
        "id": "types",
        "title": "종류",
        "description": "You can create different types of toasts (success, error, warning, info) with appropriate styling. For example, to create a success toast, you can do:",
        "source": "toast/types"
      },
      {
        "id": "promise-toast",
        "title": "비동기 처리",
        "description": "You can use toaster.promise() to automatically handle the different states of an asynchronous operation. It provides options for the success, error, and loading states of the promise and will automatically update the toast when the promise resolves or rejects.",
        "source": "toast/promise-toast"
      },
      {
        "id": "update",
        "title": "내용 갱신",
        "description": "To update a toast, use the toast.update method.",
        "source": "toast/update"
      },
      {
        "id": "action",
        "title": "추가 동작",
        "description": "To add an action to a toast, use the toast.action property.",
        "source": "toast/action"
      },
      {
        "id": "duration",
        "title": "표시 시간",
        "description": "You can control how long a toast stays visible by setting a custom duration in milliseconds, or use Infinity to keep it visible until manually dismissed.",
        "source": "toast/duration"
      },
      {
        "id": "max-toasts",
        "title": "최대 표시 수",
        "description": "Set the max prop on the createToaster function to define the maximum number of toasts that can be rendered at any one time. Any extra toasts will be queued and rendered when a toast has been dismissed.",
        "source": "toast/max-toasts"
      },
      {
        "id": "placement",
        "title": "배치",
        "description": "Configure where toasts appear on the screen using the placement option in createToaster. Options include top-start, top-end, bottom-start, bottom-end, and more.",
        "source": "toast/placement"
      }
    ],
    "english": "Toast"
  },
  {
    "id": "toggle",
    "title": "토글",
    "description": "버튼을 누를 때마다 선택 상태가 바뀝니다.",
    "url": "https://ark-ui.com/docs/components/toggle",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "toggle/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the pressed and onPressedChange props to control the toggle's state.",
        "source": "toggle/controlled"
      },
      {
        "id": "disabled",
        "title": "비활성",
        "description": "Use the disabled prop to disable the toggle.",
        "source": "toggle/disabled"
      },
      {
        "id": "indicator",
        "title": "표시기",
        "description": "Use the Toggle.Indicator component to render different indicators based on the state of the toggle.",
        "source": "toggle/indicator"
      }
    ],
    "english": "Toggle"
  },
  {
    "id": "toggle-group",
    "title": "토글 그룹",
    "description": "여러 버튼의 선택 상태를 한 그룹으로 관리합니다.",
    "url": "https://ark-ui.com/docs/components/toggle-group",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "toggle-group/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "Use the value and onValueChange props to control the toggle group state.",
        "source": "toggle-group/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the toggle group is to use the RootProvider component and the useToggleGroup hook. This way you can access the state and methods from outside the component.",
        "source": "toggle-group/root-provider"
      },
      {
        "id": "multiple",
        "title": "다중 선택",
        "description": "Demonstrates how to enable multiple selection within the group.",
        "source": "toggle-group/multiple"
      },
      {
        "id": "with-tooltip",
        "title": "툴팁과 함께 사용",
        "description": "Pair an item with a Tooltip.Trigger via asChild, matching their ids with ids.item and ids.trigger so they share one element and tab stop.",
        "source": "toggle-group/with-tooltip"
      }
    ],
    "english": "Toggle Group"
  },
  {
    "id": "tooltip",
    "title": "툴팁",
    "description": "마우스를 올리거나 키보드로 초점을 맞추면 짧은 설명이 나타납니다.",
    "url": "https://ark-ui.com/docs/components/tooltip",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "tooltip/basic"
      },
      {
        "id": "controlled",
        "title": "제어형",
        "description": "To create a controlled Tooltip component, manage the state of whether the tooltip is open using the open prop:",
        "source": "tooltip/controlled"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the tooltip is to use the RootProvider component and the useTooltip hook. This way you can access the state and methods from outside the component.",
        "source": "tooltip/root-provider"
      },
      {
        "id": "arrow",
        "title": "화살표",
        "description": "To display an arrow pointing to the trigger from the tooltip, use the Tooltip.Arrow and Tooltip.ArrowTip components:",
        "source": "tooltip/arrow"
      },
      {
        "id": "delay",
        "title": "지연",
        "description": "To configure the open and close delay for the Tooltip, use the closeDelay and openDelay props:",
        "source": "tooltip/delay"
      },
      {
        "id": "positioning",
        "title": "위치 지정",
        "description": "To customize the position of the Tooltip relative to the trigger, use the positioning prop:",
        "source": "tooltip/positioning"
      },
      {
        "id": "context",
        "title": "컨텍스트",
        "description": "Access the tooltip's state and methods with Tooltip.Context or the useTooltipContext hook:",
        "source": "tooltip/context"
      },
      {
        "id": "within-fixed",
        "title": "고정 영역 안에서 사용",
        "description": "When rendering a tooltip inside a fixed-position container, set positioning.strategy to \"fixed\" to ensure proper positioning.",
        "source": "tooltip/within-fixed"
      },
      {
        "id": "multiple-triggers",
        "title": "여러 트리거",
        "description": "Share a single tooltip across multiple trigger elements. Pass a value to each Tooltip.Trigger — the tooltip repositions to whichever trigger is hovered without closing.",
        "source": "tooltip/multiple-triggers"
      }
    ],
    "english": "Tooltip"
  },
  {
    "id": "tour",
    "title": "둘러보기",
    "description": "화면의 주요 기능을 순서대로 안내합니다.",
    "url": "https://ark-ui.com/docs/components/tour",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "tour/basic"
      },
      {
        "id": "mixed-types",
        "title": "단계 유형",
        "description": "Demonstrate all three step types in a single tour: dialog for welcome/completion, tooltip anchored to elements, and floating for fixed-position content.",
        "source": "tour/mixed-types"
      },
      {
        "id": "progress-bar",
        "title": "진행 상황",
        "description": "Display a visual progress indicator at the bottom of the tour content showing how far along the user is.",
        "source": "tour/progress-bar"
      },
      {
        "id": "skip-tour",
        "title": "건너뛰기",
        "description": "Allow users to skip the entire tour at any step by adding a skip action.",
        "source": "tour/skip-tour"
      },
      {
        "id": "keyboard-navigation",
        "title": "키보드 탐색",
        "description": "Enable arrow key navigation between tour steps using the keyboardNavigation prop.",
        "source": "tour/keyboard-navigation"
      },
      {
        "id": "events",
        "title": "이벤트",
        "description": "Listen to tour lifecycle events like onStepChange and onStatusChange to track user progress.",
        "source": "tour/events"
      },
      {
        "id": "wait-for-click",
        "title": "클릭 대기",
        "description": "Use the effect function with waitForEvent to wait for user interaction before proceeding to the next step.",
        "source": "tour/wait-for-click"
      },
      {
        "id": "wait-for-input",
        "title": "입력 대기",
        "description": "Create form tutorials that wait for users to enter valid input before advancing.",
        "source": "tour/wait-for-input"
      },
      {
        "id": "wait-for-element",
        "title": "요소 대기",
        "description": "Wait for dynamically rendered elements to appear in the DOM before showing a step.",
        "source": "tour/wait-for-element"
      },
      {
        "id": "async-step",
        "title": "비동기 단계",
        "description": "Load data asynchronously and update step content before displaying it using the effect function with show() and update().",
        "source": "tour/async-step"
      }
    ],
    "english": "Tour"
  },
  {
    "id": "tree-view",
    "title": "트리 뷰",
    "english": "Tree View",
    "description": "폴더처럼 계층이 있는 항목을 펼치고 접습니다.",
    "url": "https://ark-ui.com/docs/components/tree-view",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "tree-view/basic"
      },
      {
        "id": "controlled-expanded",
        "title": "펼침 상태 제어",
        "description": "Pass the expandedValue and onExpandedChange props to the TreeView.Root component to control the expanded state of the tree view.",
        "source": "tree-view/controlled-expanded"
      },
      {
        "id": "controlled-selected",
        "title": "선택 상태 제어",
        "description": "Pass the selectedValue and onSelectionChange props to the TreeView.Root component to control the selected state of the tree view.",
        "source": "tree-view/controlled-selected"
      },
      {
        "id": "root-provider",
        "title": "루트 프로바이더",
        "description": "An alternative way to control the tree view is to use the RootProvider component and the useTreeView hook. This way you can access the state and methods from outside the component.",
        "source": "tree-view/root-provider"
      },
      {
        "id": "async-loading",
        "title": "필요할 때 불러오기",
        "description": "Lazy loading is a feature that allows the tree view to load children of a node on demand (or async). This helps to improve the initial load time and memory usage. To use this, you need to provide the following: - loadChildren — A function that is used to load the children of a node. - onLoadChildrenComplete — A callback that is called when the children of a node are loaded. Used to update the tree collection. - childrenCount — A number that indicates the number of children of a branch node.",
        "source": "tree-view/async-loading"
      },
      {
        "id": "lazy-mount",
        "title": "지연 마운트",
        "description": "Lazy mounting is a feature that allows the content of a tree view to be rendered only when it is expanded. This is useful for performance optimization, especially when tree content is large or complex. To enable lazy mounting, use the lazyMount prop on the TreeView.Root component. In addition, the unmountOnExit prop can be used in conjunction with lazyMount to unmount the tree view content when branches are collapsed, freeing up resources. The next time a branch is expanded, its content will be re-rendered.",
        "source": "tree-view/lazy-mount"
      },
      {
        "id": "filtering",
        "title": "필터링",
        "description": "Filtering is useful when you have a large tree and you want to filter the nodes to only show the ones that match the search query. Here's an example that composes the filter method from the TreeCollection and useFilter hook to filter the nodes.",
        "source": "tree-view/filtering"
      },
      {
        "id": "links",
        "title": "링크",
        "description": "Tree items can be rendered as links to another page or website. This could be useful for documentation sites. Here's an example that modifies the tree collection to represent an hierarchical link structure. It uses the asChild prop to render the tree items as links, passing the href prop to a element.",
        "source": "tree-view/links"
      },
      {
        "id": "virtualized",
        "title": "가상화",
        "description": "For large tree views with thousands of nodes, virtualization can significantly improve performance by only rendering visible nodes. Key implementation details: - Use useTreeView hook with TreeView.RootProvider for programmatic control - Pass scrollToIndexFn to enable keyboard navigation within the virtualized list - Use getVisibleNodes() to get the flattened list of currently visible nodes",
        "source": "tree-view/virtualized"
      },
      {
        "id": "checkbox-tree",
        "title": "체크박스 트리",
        "description": "Use the defaultCheckedValue prop to enable checkbox selection mode. This allows users to select multiple nodes with checkboxes, including parent-child selection relationships.",
        "source": "tree-view/checkbox-tree"
      },
      {
        "id": "expand-collapse-all",
        "title": "모두 펼치기·접기",
        "description": "Use the expand() and collapse() methods from the tree view context to programmatically expand or collapse all branches.",
        "source": "tree-view/expand-collapse-all"
      },
      {
        "id": "mutation",
        "title": "항목 변경",
        "description": "Use the collection's remove() and replace() methods to dynamically add and remove nodes from the tree. This is useful for building file explorer interfaces where users can create and delete files.",
        "source": "tree-view/mutation"
      },
      {
        "id": "rename-node",
        "title": "이름 바꾸기",
        "description": "Enable inline renaming of nodes using the canRename prop and onRenameComplete callback. Press F2 to activate rename mode on the focused node.",
        "source": "tree-view/rename-node"
      }
    ]
  }
] as const;

export const projectData = [
  {
    "id": "button",
    "title": "버튼",
    "english": "Button",
    "description": "클릭하거나 키보드로 동작을 실행합니다.",
    "url": "",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "button/basic"
      }
    ]
  },
  {
    "id": "chips",
    "title": "칩",
    "english": "Chips",
    "description": "상태와 분류를 짧은 문구로 표시합니다.",
    "url": "",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "chips/basic"
      }
    ]
  },
  {
    "id": "skeleton",
    "title": "스켈레톤",
    "english": "Skeleton",
    "description": "로딩 중인 콘텐츠의 자리를 미리 표시합니다.",
    "url": "",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "skeleton/basic"
      }
    ]
  },
  {
    "id": "callout",
    "title": "안내 상자",
    "english": "Callout",
    "description": "중요한 안내를 본문 안에 강조합니다.",
    "url": "",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "callout/basic"
      }
    ]
  },
  {
    "id": "code-editor",
    "title": "코드 뷰어",
    "english": "Code editor",
    "description": "코드를 줄 번호와 함께 보여 줍니다.",
    "url": "",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "code-editor/basic"
      }
    ]
  },
  {
    "id": "table",
    "title": "표",
    "english": "Table",
    "description": "행과 열로 데이터를 비교합니다.",
    "url": "",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "table/basic"
      }
    ]
  },
  {
    "id": "json-tree-view",
    "title": "JSON 트리",
    "english": "JSON tree view",
    "description": "중첩된 데이터 구조를 펼쳐 봅니다.",
    "url": "",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "json-tree-view/basic"
      }
    ]
  },
  {
    "id": "swap",
    "title": "콘텐츠 전환",
    "english": "Swap",
    "description": "한 자리에서 두 가지 내용을 전환합니다.",
    "url": "",
    "examples": [
      {
        "id": "basic",
        "title": "기본",
        "description": "",
        "source": "swap/basic"
      }
    ]
  }
] as const;
