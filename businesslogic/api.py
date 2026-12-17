from django.http import HttpRequest

import time

from ninja import Router

from common.schemas import BaseJsonResponse
from businesslogic.schemas.request import (
    GetNewsDetailRequest, GetNewsListRequest, \
    GetProgramDetailRequest, GetProgramListRequest, \
    GetPageGroupRequest, GetPageDetailRequest, SearchRequest, GetNewsPaginationRequest, \
    EmailFeedbackRequest
)
from businesslogic.schemas.response import (
    NewsListResponse, NewsDetailResponse, \
    ProgramListResponse, ProgramDetailResponse, \
    PageGroupResponse, PageDetailResponse, SearchResponse, NewsPaginationResponse, \
    NewsListLandingResponse, SliderListResponse, SettingListResponse, MenuResponse
)
from businesslogic.views.news import get_news_list, get_news_detail, get_landing_news_list, get_news_pagination
from businesslogic.views.program import get_program_list, get_program_detail, get_landing_program_list
from businesslogic.views.page import get_page_list_by_group, get_page_by_code
from businesslogic.views.feedback import send_feedback_email
from businesslogic.views.search import page_fulltext_search
from businesslogic.views.slider import get_slider_list
from businesslogic.views.setting import get_settings
from businesslogic.views.menu import get_menu


#


router = Router()


@router.get('/blank', response={200: BaseJsonResponse})
def blank_request(request: HttpRequest):
    return 200, {'code': 'OK', 'message': 'This is blank request!'}


#


@router.post('/news/pagination', response={200: NewsPaginationResponse})
def get_news_pagination_endpoint(request: HttpRequest, request_data: GetNewsPaginationRequest):
    return 200, {'code': 'OK', 'message': '', 'news_pagination': get_news_pagination(request_data.page)}


@router.post('/news/list', response={200: NewsListResponse})
def get_news_list_endpoint(request: HttpRequest):
    return 200, {'code': 'OK', 'message': '', 'news_list': get_news_list()}


@router.post('/news/landing-list', response={200: NewsListLandingResponse})
def get_news_landing_list_endpoint(request: HttpRequest):
    return 200, {'code': 'OK', 'message': '', 'news_list': get_landing_news_list()}


@router.post('/news/detail', response={200: NewsDetailResponse})
def get_news_detail_endpoint(request: HttpRequest, request_data: GetNewsDetailRequest):
    return 200, {'code': 'OK', 'message': '', 'news_detail': get_news_detail(request_data.news_id)}


#


@router.post('/program/list', response={200: ProgramListResponse})
def get_program_list_endpoint(request: HttpRequest):
    return 200, {'code': 'OK', 'message': '', 'program_list': get_program_list()}


@router.post('/program/landing-list', response={200: ProgramListResponse})
def get_program_landing_list_endpoint(request: HttpRequest):
    return 200, {'code': 'OK', 'message': '', 'program_list': get_landing_program_list()}


@router.post('/program/detail', response={200: ProgramDetailResponse})
def get_program_detail_endpoint(request: HttpRequest, request_data: GetProgramDetailRequest):
    return 200, {'code': 'OK', 'message': '', 'program_detail': get_program_detail(request_data.program_id)}


#


@router.post('/page-group/list', response={200: PageGroupResponse})
def get_page_group_endpoint(request: HttpRequest, request_data: GetPageGroupRequest):
    return 200, {'code': 'OK', 'message': '', 'page_list': get_page_list_by_group(request_data.group)}


@router.post('/page/detail', response={200: PageDetailResponse})
def get_page_detail_endpoint(request: HttpRequest, request_data: GetPageDetailRequest):
    return 200, {'code': 'OK', 'message': '', 'page_detail': get_page_by_code(request_data.code)}


#


@router.post('/send-feedback-email', response={200: BaseJsonResponse})
def send_feedback_email_endpoint(request: HttpRequest, request_data: EmailFeedbackRequest):
    try:
        send_feedback_email(request_data.email, request_data.name, request_data.message)
        return 200, {'code': 'OK', 'message': 'Сообщение успешно отправлено'}
    except Exception as e:
        return 200, {'code': 'ERR', 'message': str(e)}


#


@router.post('/search', response={200: SearchResponse})
def search_endpoint(request: HttpRequest, request_data: SearchRequest):
    return 200, {'code': 'OK', 'message': '', 'page_list': page_fulltext_search(request_data.searchstr)}


#


@router.post('/slider', response={200: SliderListResponse})
def slider_endpoint(request: HttpRequest):
    return 200, {'code': 'OK', 'message': '', 'slider_list': get_slider_list()}


@router.post('/settings', response={200: SettingListResponse})
def get_settings_endpoint(request: HttpRequest):
    return 200, {'code': 'OK', 'message': '', 'setting_list': get_settings()}


@router.post('/menu', response={200: MenuResponse})
def menu_endpoint(request: HttpRequest):
    return 200, {'code': 'OK', 'message': '', 'menu_list': get_menu()}
