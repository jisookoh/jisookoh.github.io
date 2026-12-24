'use client';

import '../../examples.css';

import { Checkbox } from '@repo/ui/checkbox';
import { Editable } from '@repo/ui/editable';
import { Field } from '@repo/ui/field';
import { Fieldset } from '@repo/ui/fieldset';
import { Check, Eye, EyeOff, Minus, Plus } from '@repo/ui/icons';
import { NumberInput } from '@repo/ui/number-input';
import { PasswordInput } from '@repo/ui/password-input';
import { PinInput } from '@repo/ui/pin-input';
import { RadioGroup } from '@repo/ui/radio-group';
import { SegmentGroup } from '@repo/ui/segment-group';
import { Switch } from '@repo/ui/switch';
import { Toggle } from '@repo/ui/toggle';
import { ToggleGroup } from '@repo/ui/toggle-group';

import { sizes, displayLabel, ShowcaseCard, VariantRow } from './showcase-card';
import { showInteractionResult } from './showcase-feedback';

export function FormControlsGallery() {
  return (
    <>
      <ShowcaseCard
        description="세 가지 크기, 선택·미선택·비활성 상태를 네이티브 체크박스로 검증합니다."
        id="checkbox"
        interactive
        name="체크박스"
      >
        <VariantRow label="크기">
          {sizes.map((size, index) => (
            <Checkbox.Root
              defaultChecked={index === 1}
              key={size}
              onCheckedChange={(details) =>
                showInteractionResult('Checkbox', `${size} 값: ${String(details.checked)}`)
              }
              size={size}
            >
              <Checkbox.Control>
                <Checkbox.Indicator>
                  <Check aria-hidden />
                </Checkbox.Indicator>
              </Checkbox.Control>
              <Checkbox.Label>{displayLabel(size)}</Checkbox.Label>
              <Checkbox.HiddenInput />
            </Checkbox.Root>
          ))}
        </VariantRow>
        <VariantRow label="상태">
          <Checkbox.Root defaultChecked="indeterminate">
            <Checkbox.Control>
              <Checkbox.Indicator>
                <Check aria-hidden />
              </Checkbox.Indicator>
              <Checkbox.Indicator indeterminate>
                <Minus aria-hidden />
              </Checkbox.Indicator>
            </Checkbox.Control>
            <Checkbox.Label>일부 선택</Checkbox.Label>
            <Checkbox.HiddenInput />
          </Checkbox.Root>
          <Checkbox.Root invalid>
            <Checkbox.Control>
              <Checkbox.Indicator>
                <Check aria-hidden />
              </Checkbox.Indicator>
            </Checkbox.Control>
            <Checkbox.Label>유효하지 않음</Checkbox.Label>
            <Checkbox.HiddenInput />
          </Checkbox.Root>
          <Checkbox.Root defaultChecked readOnly>
            <Checkbox.Control>
              <Checkbox.Indicator>
                <Check aria-hidden />
              </Checkbox.Indicator>
            </Checkbox.Control>
            <Checkbox.Label>읽기 전용</Checkbox.Label>
            <Checkbox.HiddenInput />
          </Checkbox.Root>
          <Checkbox.Root disabled>
            <Checkbox.Control />
            <Checkbox.Label>비활성</Checkbox.Label>
            <Checkbox.HiddenInput />
          </Checkbox.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="키보드 Space 조작과 checked 상태가 연결된 세 가지 크기입니다."
        id="switch"
        interactive
        name="스위치"
      >
        <VariantRow label="크기">
          {sizes.map((size, index) => (
            <Switch.Root
              defaultChecked={index === 2}
              key={size}
              onCheckedChange={(details) =>
                showInteractionResult(
                  'Switch',
                  `${size} 알림: ${details.checked ? '켜짐' : '꺼짐'}`,
                )
              }
              size={size}
            >
              <Switch.Label>{displayLabel(size)}</Switch.Label>
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
              <Switch.HiddenInput />
            </Switch.Root>
          ))}
        </VariantRow>
        <VariantRow label="상태">
          <Switch.Root defaultChecked readOnly>
            <Switch.Label>읽기 전용</Switch.Label>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.HiddenInput />
          </Switch.Root>
          <Switch.Root disabled>
            <Switch.Label>비활성</Switch.Label>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.HiddenInput />
          </Switch.Root>
          <Switch.Root invalid>
            <Switch.Label>유효하지 않음</Switch.Label>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.HiddenInput />
          </Switch.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="방향키로 이동하고 선택하는 접근 가능한 단일 선택 그룹입니다."
        id="radio-group"
        interactive
        name="라디오 그룹"
      >
        <VariantRow label="horizontal">
          <RadioGroup.Root
            defaultValue="email"
            name="notification-channel"
            onValueChange={(details) =>
              showInteractionResult('Radio group', `선택값: ${details.value}`)
            }
            orientation="horizontal"
            size="md"
          >
            <RadioGroup.Label>알림 채널</RadioGroup.Label>
            {['email', 'push', 'none'].map((value) => (
              <RadioGroup.Item disabled={value === 'none'} key={value} value={value}>
                <RadioGroup.ItemControl />
                <RadioGroup.ItemText>{displayLabel(value)}</RadioGroup.ItemText>
                <RadioGroup.ItemHiddenInput />
              </RadioGroup.Item>
            ))}
            <RadioGroup.Indicator />
          </RadioGroup.Root>
        </VariantRow>
        <VariantRow label="vertical">
          <RadioGroup.Root defaultValue="system" orientation="vertical" size="sm">
            <RadioGroup.Label>테마</RadioGroup.Label>
            {['system', 'light', 'dark'].map((value) => (
              <RadioGroup.Item key={value} value={value}>
                <RadioGroup.ItemControl />
                <RadioGroup.ItemText>{displayLabel(value)}</RadioGroup.ItemText>
                <RadioGroup.ItemHiddenInput />
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="pill/underline 형태와 선택 인디케이터를 비교합니다."
        id="segment-group"
        interactive
        name="세그먼트 그룹"
      >
        {(['pill', 'underline'] as const).map((variant) => (
          <SegmentGroup.Root
            defaultValue="daily"
            key={variant}
            onValueChange={(details) =>
              showInteractionResult('Segment group', `${variant} 선택값: ${details.value}`)
            }
            variant={variant}
          >
            <SegmentGroup.Label>{displayLabel(variant)} 기간</SegmentGroup.Label>
            {['daily', 'weekly', 'monthly'].map((value) => (
              <SegmentGroup.Item key={value} value={value}>
                <SegmentGroup.ItemControl />
                <SegmentGroup.ItemText>{displayLabel(value)}</SegmentGroup.ItemText>
                <SegmentGroup.ItemHiddenInput />
              </SegmentGroup.Item>
            ))}
            <SegmentGroup.Indicator />
          </SegmentGroup.Root>
        ))}
      </ShowcaseCard>

      <ShowcaseCard
        description="aria-pressed를 사용하는 독립 토글을 sm/md/lg 크기로 제공합니다."
        id="toggle"
        interactive
        name="토글"
      >
        <VariantRow label="크기">
          {sizes.map((size) => (
            <Toggle.Root
              defaultPressed={size === 'md'}
              key={size}
              onPressedChange={(pressed) =>
                showInteractionResult('Toggle', `${size} 상태: ${pressed ? '선택' : '해제'}`)
              }
              size={size}
            >
              {displayLabel(size)}
            </Toggle.Root>
          ))}
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="복수 선택과 roving focus를 지원하는 묶음 토글입니다."
        id="toggle-group"
        interactive
        name="토글 그룹"
      >
        <VariantRow label="single">
          <ToggleGroup.Root
            aria-label="텍스트 정렬"
            defaultValue={['left']}
            deselectable={false}
            multiple={false}
            onValueChange={(details) =>
              showInteractionResult('Toggle group', `정렬값: ${details.value.join(', ')}`)
            }
            size="md"
          >
            <ToggleGroup.Item value="left">왼쪽</ToggleGroup.Item>
            <ToggleGroup.Item value="center">가운데</ToggleGroup.Item>
            <ToggleGroup.Item value="right">오른쪽</ToggleGroup.Item>
          </ToggleGroup.Root>
        </VariantRow>
        <VariantRow label="multiple">
          <ToggleGroup.Root
            aria-label="텍스트 스타일"
            defaultValue={['bold', 'underline']}
            multiple
            onValueChange={(details) =>
              showInteractionResult('Toggle group', `서식: ${details.value.join(', ') || '없음'}`)
            }
            size="sm"
          >
            <ToggleGroup.Item value="bold">굵게</ToggleGroup.Item>
            <ToggleGroup.Item value="italic">기울임꼴</ToggleGroup.Item>
            <ToggleGroup.Item value="underline">밑줄</ToggleGroup.Item>
          </ToggleGroup.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="라벨·도움말·오류·필수 상태가 입력 요소와 자동 연결됩니다."
        id="field"
        interactive
        name="필드"
      >
        <Field.Root required size="md">
          <Field.Label>
            프로젝트 이름 <Field.RequiredIndicator>*</Field.RequiredIndicator>
          </Field.Label>
          <Field.Input
            onBlur={(event) =>
              showInteractionResult(
                'Field',
                `프로젝트명: ${event.currentTarget.value || '(비어 있음)'}`,
              )
            }
            placeholder="새 작업 공간"
          />
          <Field.HelperText>작업 공간의 모든 사용자에게 표시됩니다.</Field.HelperText>
        </Field.Root>
        <Field.Root invalid size="md">
          <Field.Label>저장소 주소</Field.Label>
          <Field.Input
            defaultValue="not-a-url"
            onBlur={(event) =>
              showInteractionResult('Field validation', `입력값: ${event.currentTarget.value}`)
            }
          />
          <Field.ErrorText>올바른 주소를 입력하세요.</Field.ErrorText>
        </Field.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="관련 필드를 native fieldset/legend 구조로 묶고 상태를 공유합니다."
        id="fieldset"
        interactive
        name="필드 그룹"
      >
        <Fieldset.Root size="md">
          <Fieldset.Legend>배포 대상</Fieldset.Legend>
          <Fieldset.HelperText>기본 실행 환경을 선택하세요.</Fieldset.HelperText>
          <RadioGroup.Root
            defaultValue="edge"
            name="runtime"
            onValueChange={(details) =>
              showInteractionResult('Fieldset', `런타임: ${details.value}`)
            }
          >
            {['edge', 'node', 'static'].map((value) => (
              <RadioGroup.Item key={value} value={value}>
                <RadioGroup.ItemControl />
                <RadioGroup.ItemText>{displayLabel(value)}</RadioGroup.ItemText>
                <RadioGroup.ItemHiddenInput />
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        </Fieldset.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="보기·편집·저장·취소 흐름을 키보드로 사용할 수 있는 인라인 편집기입니다."
        id="editable"
        interactive
        name="편집 가능 텍스트"
      >
        <VariantRow label="explicit">
          <Editable.Root
            activationMode="none"
            defaultValue="Design system"
            maxLength={40}
            onValueCommit={(details) =>
              showInteractionResult('Editable', `저장된 값: ${details.value}`)
            }
            onValueRevert={(details) =>
              showInteractionResult('Editable', `편집 취소: ${details.value}`)
            }
            submitMode="enter"
          >
            <Editable.Label>작업 공간 이름</Editable.Label>
            <Editable.Area>
              <Editable.Preview />
              <Editable.Input />
            </Editable.Area>
            <Editable.Control>
              <Editable.EditTrigger>편집</Editable.EditTrigger>
              <Editable.SubmitTrigger>저장</Editable.SubmitTrigger>
              <Editable.CancelTrigger>취소</Editable.CancelTrigger>
            </Editable.Control>
          </Editable.Root>
        </VariantRow>
        <VariantRow label="double click">
          <Editable.Root
            activationMode="dblclick"
            autoResize
            defaultValue="Double-click this text"
            selectOnFocus
            submitMode="blur"
          >
            <Editable.Label>제목 편집</Editable.Label>
            <Editable.Area>
              <Editable.Preview />
              <Editable.Input />
            </Editable.Area>
          </Editable.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="표시/숨김 상태와 입력 타입을 동기화하며 아이콘에는 접근 가능한 이름을 둡니다."
        id="password-input"
        interactive
        name="비밀번호 입력"
      >
        <PasswordInput.Root
          defaultVisible={false}
          onVisibilityChange={(details) =>
            showInteractionResult(
              'Password input',
              `비밀번호 표시 상태: ${details.visible ? '표시' : '숨김'}`,
            )
          }
          size="md"
        >
          <PasswordInput.Label>서명 비밀번호</PasswordInput.Label>
          <PasswordInput.Control>
            <PasswordInput.Input name="password" />
            <PasswordInput.VisibilityTrigger aria-label="비밀번호 표시 전환">
              <PasswordInput.Indicator fallback={<Eye aria-hidden />}>
                <EyeOff aria-hidden />
              </PasswordInput.Indicator>
            </PasswordInput.VisibilityTrigger>
          </PasswordInput.Control>
        </PasswordInput.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="OTP 입력 이동, 붙여넣기, 완료 이벤트를 지원하는 4자리 입력입니다."
        id="pin-input"
        interactive
        name="PIN 입력"
      >
        <VariantRow label="numeric OTP">
          <PinInput.Root
            blurOnComplete
            count={4}
            name="verificationCode"
            onValueComplete={(details) =>
              showInteractionResult('Pin input', `4자리 입력 완료: ${details.value.join('')}`)
            }
            onValueInvalid={(details) =>
              showInteractionResult('Pin input', `허용되지 않는 값: ${details.value}`)
            }
            otp
            size="md"
          >
            <PinInput.Label>인증번호</PinInput.Label>
            <PinInput.Control>
              {[0, 1, 2, 3].map((index) => (
                <PinInput.Input index={index} key={index} />
              ))}
            </PinInput.Control>
            <PinInput.HiddenInput />
          </PinInput.Root>
        </VariantRow>
        <VariantRow label="masked">
          <PinInput.Root count={4} mask size="sm" type="alphanumeric">
            <PinInput.Label>가려진 접근 코드</PinInput.Label>
            <PinInput.Control>
              {[0, 1, 2, 3].map((index) => (
                <PinInput.Input index={index} key={index} />
              ))}
            </PinInput.Control>
            <PinInput.HiddenInput />
          </PinInput.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="증감 버튼과 Arrow/Home/End 키를 지원하는 숫자 입력입니다."
        id="number-input"
        interactive
        name="숫자 입력"
      >
        <VariantRow label="step + scrub">
          <NumberInput.Root
            allowMouseWheel
            defaultValue="4"
            max={20}
            min={0}
            onValueCommit={(details) =>
              showInteractionResult('Number input', `확정값: ${details.value}`)
            }
            step={2}
          >
            <NumberInput.Label>작업자 수</NumberInput.Label>
            <NumberInput.Scrubber>끌어서 조정</NumberInput.Scrubber>
            <NumberInput.Control>
              <NumberInput.DecrementTrigger aria-label="작업자 수 줄이기">
                <Minus aria-hidden />
              </NumberInput.DecrementTrigger>
              <NumberInput.Input />
              <NumberInput.IncrementTrigger aria-label="작업자 수 늘리기">
                <Plus aria-hidden />
              </NumberInput.IncrementTrigger>
            </NumberInput.Control>
            <NumberInput.ValueText />
          </NumberInput.Root>
        </VariantRow>
        <VariantRow label="formatted">
          <NumberInput.Root
            defaultValue="12500"
            formatOptions={{ currency: 'KRW', style: 'currency' }}
            min={0}
            step={1000}
          >
            <NumberInput.Label>월 예산</NumberInput.Label>
            <NumberInput.Control>
              <NumberInput.DecrementTrigger aria-label="예산 줄이기">
                <Minus aria-hidden />
              </NumberInput.DecrementTrigger>
              <NumberInput.Input />
              <NumberInput.IncrementTrigger aria-label="예산 늘리기">
                <Plus aria-hidden />
              </NumberInput.IncrementTrigger>
            </NumberInput.Control>
            <NumberInput.ValueText />
          </NumberInput.Root>
        </VariantRow>
      </ShowcaseCard>
    </>
  );
}
