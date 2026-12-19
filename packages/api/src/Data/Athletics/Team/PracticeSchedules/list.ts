import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'athletics.team.practice_schedules:list';

export type TeamPracticeScheduleCollection = ResponseData<operations, 'list_athletics_team_practice_schedules'>;
export type TeamPracticeScheduleExpandedCollection = ResponseDataValuesExpanded<operations, 'list_athletics_team_practice_schedules'>;

/** List Athletics: Team Practice Schedules */
export async function list({ 
  id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_athletics_team_practice_schedules'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<TeamPracticeScheduleCollection>;
export async function list({ 
  id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_athletics_team_practice_schedules'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<TeamPracticeScheduleExpandedCollection>;
export async function list({ 
  id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_athletics_team_practice_schedules'>): Promise<TeamPracticeScheduleCollection|TeamPracticeScheduleExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/athletics/team/{id}/practice_schedules', {
      params: {
        path : { id,  },
        header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of TeamPracticeSchedule at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_athletics_team_practice_schedules'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as TeamPracticeScheduleCollection|TeamPracticeScheduleExpandedCollection;
}