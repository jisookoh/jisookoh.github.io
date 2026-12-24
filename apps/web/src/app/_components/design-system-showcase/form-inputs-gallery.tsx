'use client';

import '../../examples.css';

/* eslint-disable jsx-a11y/aria-proptypes -- Ark Slider uses one aria-label string per thumb. */

import { AngleSlider } from '@repo/ui/angle-slider';
import { ColorPicker, parseColor } from '@repo/ui/color-picker';
import { Combobox } from '@repo/ui/combobox';
import { DateInput } from '@repo/ui/date-input';
import { DatePicker, parseDate } from '@repo/ui/date-picker';
import { FileUpload } from '@repo/ui/file-upload';
import {
  CalendarIcon,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  XIcon,
} from '@repo/ui/icons';
import { createListCollection, Listbox } from '@repo/ui/listbox';
import { RatingGroup } from '@repo/ui/rating-group';
import { Select } from '@repo/ui/select';
import { SignaturePad } from '@repo/ui/signature-pad';
import { Slider } from '@repo/ui/slider';
import { TagsInput } from '@repo/ui/tags-input';

import { displayLabel, ShowcaseCard, VariantRow } from './showcase-card';
import { showInteractionResult } from './showcase-feedback';

interface OptionItem {
  disabled?: boolean;
  label: string;
  value: string;
}

const optionCollection = createListCollection<OptionItem>({
  items: [
    { label: 'React', value: 'react' },
    { label: 'Next.js', value: 'next' },
    { disabled: true, label: 'Vue', value: 'vue' },
  ],
});

function DatePickerCalendar() {
  return (
    <DatePicker.Context>
      {(api) => (
        <DatePicker.View view="day">
          <DatePicker.ViewControl>
            <DatePicker.PrevTrigger aria-label="이전 달">
              <ChevronLeft aria-hidden />
            </DatePicker.PrevTrigger>
            <DatePicker.ViewTrigger>
              <DatePicker.RangeText />
            </DatePicker.ViewTrigger>
            <DatePicker.NextTrigger aria-label="다음 달">
              <ChevronRight aria-hidden />
            </DatePicker.NextTrigger>
          </DatePicker.ViewControl>
          <DatePicker.Table columns={7}>
            <DatePicker.TableHead>
              <DatePicker.TableRow>
                {api.weekDays.map((day) => (
                  <DatePicker.TableHeader key={day.short}>{day.short}</DatePicker.TableHeader>
                ))}
              </DatePicker.TableRow>
            </DatePicker.TableHead>
            <DatePicker.TableBody>
              {api.weeks.map((week, index) => (
                <DatePicker.TableRow key={index}>
                  {week.map((day) => (
                    <DatePicker.TableCell key={day.toString()} value={day}>
                      <DatePicker.TableCellTrigger>{day.day}</DatePicker.TableCellTrigger>
                    </DatePicker.TableCell>
                  ))}
                </DatePicker.TableRow>
              ))}
            </DatePicker.TableBody>
          </DatePicker.Table>
        </DatePicker.View>
      )}
    </DatePicker.Context>
  );
}

export function FormInputsGallery() {
  return (
    <>
      <ShowcaseCard
        description="solid/subtle 형태와 단일·범위 값을 키보드 및 포인터로 조작합니다."
        id="slider"
        interactive
        name="슬라이더"
      >
        <VariantRow label="range">
          {(['solid', 'subtle'] as const).map((variant) => (
            <Slider.Root
              aria-label={[`${variant} minimum`, `${variant} maximum`]}
              defaultValue={[20, 75]}
              key={variant}
              minStepsBetweenThumbs={10}
              onValueChangeEnd={(details) =>
                showInteractionResult('Slider', `${variant} 범위: ${details.value.join(' – ')}`)
              }
              thumbCollisionBehavior="push"
              variant={variant}
            >
              <Slider.Label>{displayLabel(variant)} 범위</Slider.Label>
              <Slider.ValueText />
              <Slider.Control>
                <Slider.Track>
                  <Slider.Range />
                </Slider.Track>
                {[0, 1].map((index) => (
                  <Slider.Thumb index={index} key={index}>
                    <Slider.HiddenInput />
                    <Slider.DraggingIndicator />
                  </Slider.Thumb>
                ))}
              </Slider.Control>
            </Slider.Root>
          ))}
        </VariantRow>
        <VariantRow label="single + markers">
          <Slider.Root
            aria-label={['Temperature offset']}
            defaultValue={[0]}
            max={50}
            min={-50}
            onValueChangeEnd={(details) =>
              showInteractionResult('Slider', `오프셋: ${details.value[0]}°`)
            }
            origin="center"
            step={5}
          >
            <Slider.Label>온도 보정</Slider.Label>
            <Slider.ValueText />
            <Slider.Control>
              <Slider.Track>
                <Slider.Range />
              </Slider.Track>
              <Slider.Thumb index={0}>
                <Slider.HiddenInput />
              </Slider.Thumb>
            </Slider.Control>
            <Slider.MarkerGroup>
              {[-50, 0, 50].map((value) => (
                <Slider.Marker key={value} value={value}>
                  {value}
                </Slider.Marker>
              ))}
            </Slider.MarkerGroup>
          </Slider.Root>
        </VariantRow>
        <VariantRow label="vertical">
          <Slider.Root
            aria-label={['Volume']}
            defaultValue={[60]}
            onValueChangeEnd={(details) =>
              showInteractionResult('Slider', `세로 값: ${details.value[0]}`)
            }
            orientation="vertical"
          >
            <Slider.Label>음량</Slider.Label>
            <Slider.Control>
              <Slider.Track>
                <Slider.Range />
              </Slider.Track>
              <Slider.Thumb index={0}>
                <Slider.HiddenInput />
              </Slider.Thumb>
            </Slider.Control>
            <Slider.ValueText />
          </Slider.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="0–359° 값을 원형 제스처와 방향키로 조절합니다."
        id="angle-slider"
        interactive
        name="각도 슬라이더"
      >
        <AngleSlider.Root
          aria-label="회전"
          defaultValue={45}
          name="rotation"
          onValueChangeEnd={(details) =>
            showInteractionResult('Angle slider', `회전값: ${details.value}°`)
          }
        >
          <AngleSlider.Label>회전 각도</AngleSlider.Label>
          <AngleSlider.Control>
            <AngleSlider.MarkerGroup>
              {[0, 90, 180, 270].map((value) => (
                <AngleSlider.Marker key={value} value={value} />
              ))}
            </AngleSlider.MarkerGroup>
            <AngleSlider.Thumb />
          </AngleSlider.Control>
          <AngleSlider.ValueText />
          <AngleSlider.HiddenInput />
        </AngleSlider.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="별점의 선택·호버 상태와 방향키/Home/End 동작을 확인합니다."
        id="rating-group"
        interactive
        name="별점"
      >
        <VariantRow label="half step">
          <RatingGroup.Root
            allowHalf
            count={5}
            defaultValue={3.5}
            name="quality"
            onValueChange={(details) =>
              showInteractionResult('Rating group', `선택한 별점: ${details.value}점`)
            }
            size="lg"
          >
            <RatingGroup.Label>컴포넌트 품질</RatingGroup.Label>
            <RatingGroup.Control>
              {[1, 2, 3, 4, 5].map((index) => (
                <RatingGroup.Item index={index} key={index}>
                  <Star aria-hidden />
                </RatingGroup.Item>
              ))}
            </RatingGroup.Control>
            <RatingGroup.HiddenInput />
          </RatingGroup.Root>
        </VariantRow>
        <VariantRow label="read only">
          <RatingGroup.Root count={5} defaultValue={4} readOnly size="sm">
            <RatingGroup.Label>공개 점수</RatingGroup.Label>
            <RatingGroup.Control>
              {[1, 2, 3, 4, 5].map((index) => (
                <RatingGroup.Item index={index} key={index}>
                  <Star aria-hidden />
                </RatingGroup.Item>
              ))}
            </RatingGroup.Control>
          </RatingGroup.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="Enter로 태그를 추가하고 각 태그를 키보드로 편집·삭제할 수 있습니다."
        id="tags-input"
        interactive
        name="태그 입력"
      >
        <TagsInput.Root
          addOnPaste
          blurBehavior="add"
          defaultValue={['react', 'a11y']}
          editable
          max={5}
          name="tags"
          onValueInvalid={(details) =>
            showInteractionResult('Tags input', `추가할 수 없음: ${details.reason}`)
          }
          onValueChange={(details) =>
            showInteractionResult('Tags input', `현재 태그: ${details.value.join(', ') || '없음'}`)
          }
        >
          <TagsInput.Label>프로젝트 태그</TagsInput.Label>
          <TagsInput.Control>
            <TagsInput.Context>
              {(context) => (
                <>
                  {context.value.map((tag, index) => (
                    <TagsInput.Item index={index} key={tag} value={tag}>
                      <TagsInput.ItemPreview>
                        <TagsInput.ItemText>{tag}</TagsInput.ItemText>
                        <TagsInput.ItemDeleteTrigger aria-label={`${tag} 삭제`}>
                          <XIcon size={14} aria-hidden />
                        </TagsInput.ItemDeleteTrigger>
                      </TagsInput.ItemPreview>
                      <TagsInput.ItemInput />
                    </TagsInput.Item>
                  ))}
                </>
              )}
            </TagsInput.Context>
            <TagsInput.Input placeholder="태그 추가" />
            <TagsInput.ClearTrigger>지우기</TagsInput.ClearTrigger>
          </TagsInput.Control>
          <TagsInput.HiddenInput />
        </TagsInput.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="드래그 앤 드롭, 파일 선택, 개별 삭제와 전체 삭제를 제공합니다."
        id="file-upload"
        interactive
        name="파일 업로드"
      >
        <FileUpload.Root
          accept={['image/*']}
          maxFileSize={2_000_000}
          maxFiles={3}
          name="assets"
          onFileChange={(details) =>
            showInteractionResult(
              'File upload',
              `선택된 파일: ${details.acceptedFiles.map((file) => file.name).join(', ') || '없음'}`,
            )
          }
          onFileReject={(details) =>
            showInteractionResult(
              'File upload',
              `거부된 파일: ${details.files.map(({ file }) => file.name).join(', ')}`,
            )
          }
        >
          <FileUpload.Label>프로젝트 파일</FileUpload.Label>
          <FileUpload.Dropzone>이미지를 끌어다 놓거나 아래 버튼을 사용하세요.</FileUpload.Dropzone>
          <FileUpload.Trigger>이미지 선택</FileUpload.Trigger>
          <FileUpload.HiddenInput />
          <FileUpload.Context>
            {(context) => (
              <FileUpload.ItemGroup>
                {context.acceptedFiles.map((file) => (
                  <FileUpload.Item file={file} key={file.name}>
                    <FileUpload.ItemPreview type="image/*">
                      <FileUpload.ItemPreviewImage alt="" />
                    </FileUpload.ItemPreview>
                    <FileUpload.ItemName>{file.name}</FileUpload.ItemName>
                    <FileUpload.ItemSizeText>{context.getFileSize(file)}</FileUpload.ItemSizeText>
                    <FileUpload.ItemDeleteTrigger>삭제</FileUpload.ItemDeleteTrigger>
                  </FileUpload.Item>
                ))}
              </FileUpload.ItemGroup>
            )}
          </FileUpload.Context>
          <FileUpload.ClearTrigger>파일 지우기</FileUpload.ClearTrigger>
        </FileUpload.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="포인터 입력 경로를 유지하며 명시적인 지우기 버튼과 숨은 폼 값을 제공합니다."
        id="signature-pad"
        interactive
        name="서명 패드"
      >
        <SignaturePad.Root
          defaultPaths={['M10 40L45 68L95 18']}
          name="signature"
          onDrawEnd={() => showInteractionResult('Signature pad', '새 서명 경로가 저장되었습니다.')}
          translations={{ clearTrigger: 'Clear signature', control: 'Signature canvas' }}
        >
          <SignaturePad.Label>승인 서명</SignaturePad.Label>
          <SignaturePad.Control>
            <SignaturePad.Segment />
            <SignaturePad.Guide />
          </SignaturePad.Control>
          <SignaturePad.ClearTrigger>서명 지우기</SignaturePad.ClearTrigger>
          <SignaturePad.Context>
            {(context) => <SignaturePad.HiddenInput value={context.paths.join(';')} />}
          </SignaturePad.Context>
        </SignaturePad.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="날짜 세그먼트마다 spinbutton 의미와 숫자 편집 규칙을 제공합니다."
        id="date-input"
        interactive
        name="날짜 입력"
      >
        <DateInput.Root
          defaultValue={[parseDate('2026-10-16')]}
          locale="ko-KR"
          name="date"
          onValueChange={(details) =>
            showInteractionResult('Date input', `선택 날짜: ${details.value.join(', ')}`)
          }
        >
          <DateInput.Label>출시일</DateInput.Label>
          <DateInput.Control>
            <DateInput.SegmentGroup>
              <DateInput.SegmentContext>
                {(segment) => <DateInput.Segment segment={segment} />}
              </DateInput.SegmentContext>
            </DateInput.SegmentGroup>
          </DateInput.Control>
          <DateInput.HiddenInput />
        </DateInput.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="입력 필드와 달력 그리드가 연결되며 방향키·PageUp/PageDown을 지원합니다."
        id="date-picker"
        interactive
        name="날짜 선택"
      >
        <DatePicker.Root
          defaultValue={[parseDate('2026-10-16')]}
          locale="ko-KR"
          onValueChange={(details) =>
            showInteractionResult('Date picker', `선택 날짜: ${details.value.join(', ')}`)
          }
        >
          <DatePicker.Label>게시일</DatePicker.Label>
          <DatePicker.Control>
            <DatePicker.Input name="publishDate" />
            <DatePicker.ClearTrigger aria-label="날짜 지우기">
              <XIcon size={16} aria-hidden />
            </DatePicker.ClearTrigger>
            <DatePicker.Trigger aria-label="달력 열기">
              <CalendarIcon size={16} aria-hidden />
            </DatePicker.Trigger>
          </DatePicker.Control>
          <DatePicker.Portal>
            <DatePicker.Positioner>
              <DatePicker.Content>
                <DatePicker.PresetTrigger value={[parseDate('2026-10-19')]}>
                  오늘
                </DatePicker.PresetTrigger>
                <DatePicker.PresetTrigger value={[parseDate('2026-10-26')]}>
                  다음 주
                </DatePicker.PresetTrigger>
                <DatePickerCalendar />
              </DatePicker.Content>
            </DatePicker.Positioner>
          </DatePicker.Portal>
        </DatePicker.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="제네릭 컬렉션을 사용한 단일 선택 드롭다운입니다."
        id="select"
        interactive
        name="선택 목록"
      >
        <Select.Root
          collection={optionCollection}
          defaultValue={['react']}
          onValueChange={(details) =>
            showInteractionResult('Select', `선택값: ${details.value.join(', ')}`)
          }
        >
          <Select.Label>프레임워크</Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="프레임워크 선택" />
              <Select.Indicator>
                <ChevronDown aria-hidden />
              </Select.Indicator>
            </Select.Trigger>
            <Select.ClearTrigger>지우기</Select.ClearTrigger>
          </Select.Control>
          <Select.Positioner>
            <Select.Content>
              <Select.List>
                {optionCollection.items.map((item) => (
                  <Select.Item item={item} key={item.value}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator>
                      <Check aria-hidden />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Content>
          </Select.Positioner>
          <Select.HiddenSelect />
        </Select.Root>
        <Select.Root
          closeOnSelect={false}
          collection={optionCollection}
          defaultValue={['react', 'next']}
          multiple
          onValueChange={(details) =>
            showInteractionResult('Select', `복수 선택: ${details.value.join(', ') || '없음'}`)
          }
        >
          <Select.Label>여러 프레임워크</Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="프레임워크 선택" />
              <Select.Indicator>
                <ChevronDown aria-hidden />
              </Select.Indicator>
            </Select.Trigger>
            <Select.ClearTrigger>지우기</Select.ClearTrigger>
          </Select.Control>
          <Select.Positioner>
            <Select.Content>
              <Select.List>
                {optionCollection.items.map((item) => (
                  <Select.Item item={item} key={item.value}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator>
                      <Check aria-hidden />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Content>
          </Select.Positioner>
          <Select.HiddenSelect />
        </Select.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="검색 입력, 필터링, 방향키 탐색과 선택을 결합합니다."
        id="combobox"
        interactive
        name="콤보박스"
      >
        <Combobox.Root
          closeOnSelect={false}
          collection={optionCollection}
          multiple
          onValueChange={(details) =>
            showInteractionResult('Combobox', `검색 선택값: ${details.value.join(', ')}`)
          }
        >
          <Combobox.Label>프레임워크 검색</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input placeholder="검색어 입력" />
            <Combobox.ClearTrigger>지우기</Combobox.ClearTrigger>
            <Combobox.Trigger>열기</Combobox.Trigger>
          </Combobox.Control>
          <Combobox.Positioner>
            <Combobox.Content>
              <Combobox.List>
                {optionCollection.items.map((item) => (
                  <Combobox.Item item={item} key={item.value}>
                    <Combobox.ItemText>{item.label}</Combobox.ItemText>
                    <Combobox.ItemIndicator>
                      <Check aria-hidden />
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                ))}
              </Combobox.List>
              <Combobox.Empty>일치하는 항목 없음</Combobox.Empty>
            </Combobox.Content>
          </Combobox.Positioner>
        </Combobox.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="항상 보이는 선택 목록으로 방향키, typeahead, Enter 선택을 지원합니다."
        id="listbox"
        interactive
        name="목록 상자"
      >
        <Listbox.Root
          collection={optionCollection}
          defaultValue={['next']}
          deselectable
          onValueChange={(details) =>
            showInteractionResult('Listbox', `선택값: ${details.value.join(', ')}`)
          }
          selectionMode="multiple"
        >
          <Listbox.Label>선호하는 프레임워크</Listbox.Label>
          <Listbox.Content>
            {optionCollection.items.map((item) => (
              <Listbox.Item item={item} key={item.value}>
                <Listbox.ItemText>{item.label}</Listbox.ItemText>
                <Listbox.ItemIndicator>
                  <Check aria-hidden />
                </Listbox.ItemIndicator>
              </Listbox.Item>
            ))}
          </Listbox.Content>
        </Listbox.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="2D 색상 영역, hue 슬라이더, hex 입력과 빠른 색상 선택을 제공합니다."
        id="color-picker"
        interactive
        name="색상 선택"
      >
        <ColorPicker.Root
          defaultValue={parseColor('hsla(260, 90%, 58%, 1)')}
          name="brandColor"
          onValueChangeEnd={(details) =>
            showInteractionResult('Color picker', `선택 색상: ${details.value.toString('hex')}`)
          }
        >
          <ColorPicker.Label>브랜드 색상</ColorPicker.Label>
          <ColorPicker.Control>
            <ColorPicker.Trigger>
              <ColorPicker.ValueSwatch />
              <ColorPicker.ValueText format="hex" />
            </ColorPicker.Trigger>
          </ColorPicker.Control>
          <ColorPicker.Positioner>
            <ColorPicker.Content>
              <ColorPicker.Area aria-label="색상 영역" xChannel="saturation" yChannel="lightness">
                <ColorPicker.AreaBackground />
                <ColorPicker.AreaThumb />
              </ColorPicker.Area>
              <ColorPicker.ChannelSlider channel="hue">
                <ColorPicker.ChannelSliderLabel>색조</ColorPicker.ChannelSliderLabel>
                <ColorPicker.ChannelSliderTrack>
                  <ColorPicker.ChannelSliderThumb />
                </ColorPicker.ChannelSliderTrack>
              </ColorPicker.ChannelSlider>
              <ColorPicker.ChannelSlider channel="alpha">
                <ColorPicker.ChannelSliderLabel>불투명도</ColorPicker.ChannelSliderLabel>
                <ColorPicker.ChannelSliderTrack>
                  <ColorPicker.TransparencyGrid />
                  <ColorPicker.ChannelSliderThumb />
                </ColorPicker.ChannelSliderTrack>
                <ColorPicker.ChannelSliderValueText />
              </ColorPicker.ChannelSlider>
              <ColorPicker.FormatSelect aria-label="색상 형식" />
              <ColorPicker.View format="rgba">
                <ColorPicker.ChannelInput aria-label="16진수 색상" channel="hex" />
              </ColorPicker.View>
              <ColorPicker.SwatchGroup>
                {['#7c3aed', '#2563eb', '#16a34a'].map((value) => (
                  <ColorPicker.SwatchTrigger
                    aria-label={`Choose ${value}`}
                    key={value}
                    value={value}
                  >
                    <ColorPicker.Swatch value={value}>
                      <ColorPicker.SwatchIndicator>
                        <Check aria-hidden />
                      </ColorPicker.SwatchIndicator>
                    </ColorPicker.Swatch>
                  </ColorPicker.SwatchTrigger>
                ))}
              </ColorPicker.SwatchGroup>
            </ColorPicker.Content>
          </ColorPicker.Positioner>
          <ColorPicker.HiddenInput />
        </ColorPicker.Root>
      </ShowcaseCard>
    </>
  );
}
