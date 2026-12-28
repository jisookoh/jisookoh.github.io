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

import { sizes, VariantLabel, ShowcaseCard, VariantRow } from './showcase-card';
import { showInteractionResult } from './showcase-feedback';

export function FormControlsGallery() {
  return (
    <>
      <ShowcaseCard id="checkbox" interactive>
        <VariantRow label="size">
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
              <Checkbox.Label>
                <VariantLabel value={size} />
              </Checkbox.Label>
              <Checkbox.HiddenInput />
            </Checkbox.Root>
          ))}
        </VariantRow>
        <VariantRow label="state">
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

      <ShowcaseCard id="switch" interactive>
        <VariantRow label="size">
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
              <Switch.Label>
                <VariantLabel value={size} />
              </Switch.Label>
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
              <Switch.HiddenInput />
            </Switch.Root>
          ))}
        </VariantRow>
        <VariantRow label="state">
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

      <ShowcaseCard id="radio-group" interactive>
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
                <RadioGroup.ItemText>
                  <VariantLabel value={value} />
                </RadioGroup.ItemText>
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
                <RadioGroup.ItemText>
                  <VariantLabel value={value} />
                </RadioGroup.ItemText>
                <RadioGroup.ItemHiddenInput />
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard id="segment-group" interactive>
        {(['pill', 'underline'] as const).map((variant) => (
          <SegmentGroup.Root
            defaultValue="daily"
            key={variant}
            onValueChange={(details) =>
              showInteractionResult('Segment group', `${variant} 선택값: ${details.value}`)
            }
            variant={variant}
          >
            <SegmentGroup.Label>
              <VariantLabel value={variant} /> 기간
            </SegmentGroup.Label>
            {['daily', 'weekly', 'monthly'].map((value) => (
              <SegmentGroup.Item key={value} value={value}>
                <SegmentGroup.ItemControl />
                <SegmentGroup.ItemText>
                  <VariantLabel value={value} />
                </SegmentGroup.ItemText>
                <SegmentGroup.ItemHiddenInput />
              </SegmentGroup.Item>
            ))}
            <SegmentGroup.Indicator />
          </SegmentGroup.Root>
        ))}
      </ShowcaseCard>

      <ShowcaseCard id="toggle" interactive>
        <VariantRow label="size">
          {sizes.map((size) => (
            <Toggle.Root
              defaultPressed={size === 'md'}
              key={size}
              onPressedChange={(pressed) =>
                showInteractionResult('Toggle', `${size} 상태: ${pressed ? '선택' : '해제'}`)
              }
              size={size}
            >
              <VariantLabel value={size} />
            </Toggle.Root>
          ))}
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard id="toggle-group" interactive>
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

      <ShowcaseCard id="field" interactive>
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

      <ShowcaseCard id="fieldset" interactive>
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
                <RadioGroup.ItemText>
                  <VariantLabel value={value} />
                </RadioGroup.ItemText>
                <RadioGroup.ItemHiddenInput />
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        </Fieldset.Root>
      </ShowcaseCard>

      <ShowcaseCard id="editable" interactive>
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

      <ShowcaseCard id="password-input" interactive>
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

      <ShowcaseCard id="pin-input" interactive>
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

      <ShowcaseCard id="number-input" interactive>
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
