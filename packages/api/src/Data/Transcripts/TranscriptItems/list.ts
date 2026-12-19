import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'transcripts.transcript_items:list';

export type TranscriptItemCollection = ResponseData<operations, 'list_transcripts_transcript_items'>;
export type TranscriptItemExpandedCollection = ResponseDataValuesExpanded<operations, 'list_transcripts_transcript_items'>;

/** List Transcripts: Transcript Items */
export async function list({ 
  person_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transcripts_transcript_items'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<TranscriptItemCollection>;
export async function list({ 
  person_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transcripts_transcript_items'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<TranscriptItemExpandedCollection>;
export async function list({ 
  person_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transcripts_transcript_items'>): Promise<TranscriptItemCollection|TranscriptItemExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/transcripts/{person_id}/transcript_items', {
      params: {
        path : { person_id,  },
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
        `Error list of TranscriptItem at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_transcripts_transcript_items'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as TranscriptItemCollection|TranscriptItemExpandedCollection;
}