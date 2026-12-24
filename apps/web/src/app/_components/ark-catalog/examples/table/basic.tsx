'use client';

import { Table } from '@repo/ui/table';
import type { ExampleOptions } from '../../options';

const rows = [
  {
    task: '디자인 토큰 정리',
    owner: '김서연',
    status: '완료',
    priority: '높음',
    due: '2026-12-28',
    note: '라이트/다크 컬러 대비 검증',
  },
  {
    task: '접근성 키보드 점검',
    owner: '이도윤',
    status: '진행 중',
    priority: '중간',
    due: '2026-12-30',
    note: '포커스 링 및 ARIA 라벨 확인',
  },
  {
    task: '문서 예제 최적화',
    owner: '박지민',
    status: '대기',
    priority: '낮음',
    due: '2027-01-05',
    note: '코드 스니펫 및 번들 경량화',
  },
];

export function Basic({ size = 'md', fixed = 'none' }: ExampleOptions = {}) {
  const pinLeft = fixed === 'left' || fixed === 'both';
  const pinRight = fixed === 'right' || fixed === 'both';
  const rootExtra = pinLeft || pinRight ? { maxWidth: 720 } : {};
  const leftProps = pinLeft ? { fixed: 'left' as const } : {};
  const rightProps = pinRight ? { fixed: 'right' as const } : {};

  return (
    <Table.Root size={size} {...rootExtra}>
      <Table.Caption>작업 목록</Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell {...leftProps}>작업</Table.HeaderCell>
          <Table.HeaderCell>담당자</Table.HeaderCell>
          <Table.HeaderCell>우선순위</Table.HeaderCell>
          <Table.HeaderCell>마감일</Table.HeaderCell>
          <Table.HeaderCell>메모</Table.HeaderCell>
          <Table.HeaderCell {...rightProps} align="end">
            상태
          </Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.task}>
            <Table.Cell {...leftProps}>{row.task}</Table.Cell>
            <Table.Cell>{row.owner}</Table.Cell>
            <Table.Cell>{row.priority}</Table.Cell>
            <Table.Cell>{row.due}</Table.Cell>
            <Table.Cell>{row.note}</Table.Cell>
            <Table.Cell {...rightProps} align="end">
              {row.status}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
