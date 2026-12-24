import { definePreset } from '@pandacss/dev';

import { globalCss } from './global-css';
import { keyframes } from './keyframes';
import { overlayViewportRecipe } from './recipes/overlay-viewport.recipe';
import { buttonRecipe } from './recipes/button.recipe';
import { chipsRecipe } from './recipes/chips.recipe';
import { skeletonRecipe } from './recipes/skeleton.recipe';
import { semanticColors } from './semantic-tokens/colors';
import { inactiveHoverSelector } from './shared/state-styles';
import { accordionSlotRecipe } from './slot-recipes/accordion.recipe';
import { angleSliderSlotRecipe } from './slot-recipes/angle-slider.recipe';
import { avatarSlotRecipe } from './slot-recipes/avatar.recipe';
import { marqueeSlotRecipe } from './slot-recipes/marquee.recipe';
import { collapsibleSlotRecipe } from './slot-recipes/collapsible.recipe';
import { calloutSlotRecipe } from './slot-recipes/callout.recipe';
import { checkboxSlotRecipe } from './slot-recipes/checkbox.recipe';
import { clipboardSlotRecipe } from './slot-recipes/clipboard.recipe';
import { colorPickerSlotRecipe } from './slot-recipes/color-picker.recipe';
import { comboboxSlotRecipe } from './slot-recipes/combobox.recipe';
import { carouselSlotRecipe } from './slot-recipes/carousel.recipe';
import { dialogSlotRecipe } from './slot-recipes/dialog.recipe';
import { drawerSlotRecipe } from './slot-recipes/drawer.recipe';
import { editableSlotRecipe } from './slot-recipes/editable.recipe';
import { fieldSlotRecipe } from './slot-recipes/field.recipe';
import { fieldsetSlotRecipe } from './slot-recipes/fieldset.recipe';
import { fileUploadSlotRecipe } from './slot-recipes/file-upload.recipe';
import { hoverCardSlotRecipe } from './slot-recipes/hover-card.recipe';
import { imageCropperSlotRecipe } from './slot-recipes/image-cropper.recipe';
import { jsonTreeViewSlotRecipe } from './slot-recipes/json-tree-view.recipe';
import { listboxSlotRecipe } from './slot-recipes/listbox.recipe';
import { navigationMenuSlotRecipe } from './slot-recipes/navigation-menu.recipe';
import { numberInputSlotRecipe } from './slot-recipes/number-input.recipe';
import { paginationSlotRecipe } from './slot-recipes/pagination.recipe';
import { passwordInputSlotRecipe } from './slot-recipes/password-input.recipe';
import { pinInputSlotRecipe } from './slot-recipes/pin-input.recipe';
import { popoverSlotRecipe } from './slot-recipes/popover.recipe';
import { tooltipSlotRecipe } from './slot-recipes/tooltip.recipe';
import { menuSlotRecipe } from './slot-recipes/menu.recipe';
import { floatingPanelSlotRecipe } from './slot-recipes/floating-panel.recipe';
import { tourSlotRecipe } from './slot-recipes/tour.recipe';
import { dateInputSlotRecipe } from './slot-recipes/date-input.recipe';
import { datePickerSlotRecipe } from './slot-recipes/date-picker.recipe';
import { toastSlotRecipe } from './slot-recipes/toast.recipe';
import { progressSlotRecipe } from './slot-recipes/progress.recipe';
import { radioGroupSlotRecipe } from './slot-recipes/radio-group.recipe';
import { ratingGroupSlotRecipe } from './slot-recipes/rating-group.recipe';
import { qrCodeSlotRecipe } from './slot-recipes/qr-code.recipe';
import { scrollAreaSlotRecipe } from './slot-recipes/scroll-area.recipe';
import { selectSlotRecipe } from './slot-recipes/select.recipe';
import { segmentGroupSlotRecipe } from './slot-recipes/segment-group.recipe';
import { signaturePadSlotRecipe } from './slot-recipes/signature-pad.recipe';
import { sliderSlotRecipe } from './slot-recipes/slider.recipe';
import { splitterSlotRecipe } from './slot-recipes/splitter.recipe';
import { surfaceCardSlotRecipe } from './slot-recipes/surface-card.recipe';
import { stepsSlotRecipe } from './slot-recipes/steps.recipe';
import { switchSlotRecipe } from './slot-recipes/switch.recipe';
import { swapSlotRecipe } from './slot-recipes/swap.recipe';
import { timerSlotRecipe } from './slot-recipes/timer.recipe';
import { treeViewSlotRecipe } from './slot-recipes/tree-view.recipe';
import { toggleGroupSlotRecipe } from './slot-recipes/toggle-group.recipe';
import { toggleSlotRecipe } from './slot-recipes/toggle.recipe';
import { tabsSlotRecipe } from './slot-recipes/tabs.recipe';
import { tagsInputSlotRecipe } from './slot-recipes/tags-input.recipe';
import { tocSlotRecipe } from './slot-recipes/toc.recipe';
import { tokens } from './tokens';

export const walletAdminPreset = definePreset({
  name: '@repo/panda-preset',
  conditions: {
    extend: {
      dark: '&:where([data-theme=dark], [data-theme=dark] *)',
      inactiveHover: inactiveHoverSelector,
    },
  },
  globalCss,
  theme: {
    extend: {
      breakpoints: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
      tokens,
      semanticTokens: {
        colors: semanticColors,
      },
      keyframes,
      recipes: {
        overlayViewport: overlayViewportRecipe,
        button: buttonRecipe,
        chips: chipsRecipe,
        skeleton: skeletonRecipe,
      },
      slotRecipes: {
        toc: tocSlotRecipe,
        accordion: accordionSlotRecipe,
        angleSlider: angleSliderSlotRecipe,
        avatar: avatarSlotRecipe,
        marquee: marqueeSlotRecipe,
        callout: calloutSlotRecipe,
        checkbox: checkboxSlotRecipe,
        clipboard: clipboardSlotRecipe,
        colorPicker: colorPickerSlotRecipe,
        combobox: comboboxSlotRecipe,
        carousel: carouselSlotRecipe,
        collapsible: collapsibleSlotRecipe,
        dialog: dialogSlotRecipe,
        drawer: drawerSlotRecipe,
        editable: editableSlotRecipe,
        field: fieldSlotRecipe,
        fieldset: fieldsetSlotRecipe,
        fileUpload: fileUploadSlotRecipe,
        hoverCard: hoverCardSlotRecipe,
        imageCropper: imageCropperSlotRecipe,
        jsonTreeView: jsonTreeViewSlotRecipe,
        listbox: listboxSlotRecipe,
        navigationMenu: navigationMenuSlotRecipe,
        numberInput: numberInputSlotRecipe,
        pagination: paginationSlotRecipe,
        passwordInput: passwordInputSlotRecipe,
        pinInput: pinInputSlotRecipe,
        popover: popoverSlotRecipe,
        tooltip: tooltipSlotRecipe,
        menu: menuSlotRecipe,
        floatingPanel: floatingPanelSlotRecipe,
        tour: tourSlotRecipe,
        dateInput: dateInputSlotRecipe,
        datePicker: datePickerSlotRecipe,
        toast: toastSlotRecipe,
        progress: progressSlotRecipe,
        radioGroup: radioGroupSlotRecipe,
        ratingGroup: ratingGroupSlotRecipe,
        qrCode: qrCodeSlotRecipe,
        scrollArea: scrollAreaSlotRecipe,
        select: selectSlotRecipe,
        segmentGroup: segmentGroupSlotRecipe,
        signaturePad: signaturePadSlotRecipe,
        slider: sliderSlotRecipe,
        splitter: splitterSlotRecipe,
        surfaceCard: surfaceCardSlotRecipe,
        steps: stepsSlotRecipe,
        switchControl: switchSlotRecipe,
        swap: swapSlotRecipe,
        timer: timerSlotRecipe,
        treeView: treeViewSlotRecipe,
        toggle: toggleSlotRecipe,
        toggleGroup: toggleGroupSlotRecipe,
        tabs: tabsSlotRecipe,
        tagsInput: tagsInputSlotRecipe,
      },
    },
  },
});

export { buttonRecipe } from './recipes/button.recipe';
export { chipsRecipe } from './recipes/chips.recipe';
export { skeletonRecipe } from './recipes/skeleton.recipe';
export { semanticColors } from './semantic-tokens/colors';
export { tocSlotRecipe } from './slot-recipes/toc.recipe';
export { accordionSlotRecipe } from './slot-recipes/accordion.recipe';
export { angleSliderSlotRecipe } from './slot-recipes/angle-slider.recipe';
export { avatarSlotRecipe } from './slot-recipes/avatar.recipe';
export { marqueeSlotRecipe } from './slot-recipes/marquee.recipe';
export { calloutSlotRecipe } from './slot-recipes/callout.recipe';
export { checkboxSlotRecipe } from './slot-recipes/checkbox.recipe';
export { clipboardSlotRecipe } from './slot-recipes/clipboard.recipe';
export { colorPickerSlotRecipe } from './slot-recipes/color-picker.recipe';
export { comboboxSlotRecipe } from './slot-recipes/combobox.recipe';
export { carouselSlotRecipe } from './slot-recipes/carousel.recipe';
export { collapsibleSlotRecipe } from './slot-recipes/collapsible.recipe';
export { dialogSlotRecipe } from './slot-recipes/dialog.recipe';
export { drawerSlotRecipe } from './slot-recipes/drawer.recipe';
export { editableSlotRecipe } from './slot-recipes/editable.recipe';
export { fieldSlotRecipe } from './slot-recipes/field.recipe';
export { fieldsetSlotRecipe } from './slot-recipes/fieldset.recipe';
export { fileUploadSlotRecipe } from './slot-recipes/file-upload.recipe';
export { hoverCardSlotRecipe } from './slot-recipes/hover-card.recipe';
export { imageCropperSlotRecipe } from './slot-recipes/image-cropper.recipe';
export { jsonTreeViewSlotRecipe } from './slot-recipes/json-tree-view.recipe';
export { listboxSlotRecipe } from './slot-recipes/listbox.recipe';
export { navigationMenuSlotRecipe } from './slot-recipes/navigation-menu.recipe';
export { numberInputSlotRecipe } from './slot-recipes/number-input.recipe';
export { paginationSlotRecipe } from './slot-recipes/pagination.recipe';
export { passwordInputSlotRecipe } from './slot-recipes/password-input.recipe';
export { pinInputSlotRecipe } from './slot-recipes/pin-input.recipe';
export { popoverSlotRecipe } from './slot-recipes/popover.recipe';
export { tooltipSlotRecipe } from './slot-recipes/tooltip.recipe';
export { menuSlotRecipe } from './slot-recipes/menu.recipe';
export { floatingPanelSlotRecipe } from './slot-recipes/floating-panel.recipe';
export { tourSlotRecipe } from './slot-recipes/tour.recipe';
export { dateInputSlotRecipe } from './slot-recipes/date-input.recipe';
export { datePickerSlotRecipe } from './slot-recipes/date-picker.recipe';
export { toastSlotRecipe } from './slot-recipes/toast.recipe';
export { progressSlotRecipe } from './slot-recipes/progress.recipe';
export { radioGroupSlotRecipe } from './slot-recipes/radio-group.recipe';
export { ratingGroupSlotRecipe } from './slot-recipes/rating-group.recipe';
export { qrCodeSlotRecipe } from './slot-recipes/qr-code.recipe';
export { scrollAreaSlotRecipe } from './slot-recipes/scroll-area.recipe';
export { selectSlotRecipe } from './slot-recipes/select.recipe';
export { segmentGroupSlotRecipe } from './slot-recipes/segment-group.recipe';
export { signaturePadSlotRecipe } from './slot-recipes/signature-pad.recipe';
export { sliderSlotRecipe } from './slot-recipes/slider.recipe';
export { splitterSlotRecipe } from './slot-recipes/splitter.recipe';
export { surfaceCardSlotRecipe } from './slot-recipes/surface-card.recipe';
export { stepsSlotRecipe } from './slot-recipes/steps.recipe';
export { switchSlotRecipe } from './slot-recipes/switch.recipe';
export { swapSlotRecipe } from './slot-recipes/swap.recipe';
export { timerSlotRecipe } from './slot-recipes/timer.recipe';
export { treeViewSlotRecipe } from './slot-recipes/tree-view.recipe';
export { toggleGroupSlotRecipe } from './slot-recipes/toggle-group.recipe';
export { toggleSlotRecipe } from './slot-recipes/toggle.recipe';
export { tabsSlotRecipe } from './slot-recipes/tabs.recipe';
export { tagsInputSlotRecipe } from './slot-recipes/tags-input.recipe';
export { tokens } from './tokens';

export { overlayViewportRecipe, overlayViewportStyles } from './recipes/overlay-viewport.recipe';
